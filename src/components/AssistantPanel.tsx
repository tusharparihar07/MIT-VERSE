import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Mic,
  MicOff,
  Radio,
  Send,
  Sparkles,
  UserPlus,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  AssistantPersona,
  CamporaEvent,
  ChatMessage,
  ClubProfile,
  NavSection,
  NotificationItem,
  UserProfile,
} from '../types/campora';

interface AssistantPanelProps {
  compact?: boolean;
  events: CamporaEvent[];
  clubs: ClubProfile[];
  notifications: NotificationItem[];
  user: UserProfile;
  onUpdateUserInterests?: (interests: string[], branch?: string) => void;
  onNavigate: (section: NavSection, extra?: { clubId?: string; filterCategory?: string }) => void;
  onOpenEvent: (eventId: string) => void;
}

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function AssistantPanel({
  compact = false,
  events,
  clubs,
  notifications,
  user,
  onUpdateUserInterests,
  onNavigate,
  onOpenEvent,
}: AssistantPanelProps) {
  const [persona, setPersona] = useState<AssistantPersona>('alex');
  const [voiceModeOpen, setVoiceModeOpen] = useState(false);
  const [intakeStep, setIntakeStep] = useState<0 | 1 | 2>(0); // 0 = off, 1 = asking interest, 2 = asking block/year
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [neuralReady, setNeuralReady] = useState(false);
  const [voiceStatusNote, setVoiceStatusNote] = useState('Checking Neural Voice API...');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'alex',
      text: `Hey ${user.isDemoAuthenticated ? user.name : 'there'}! I'm ALEX (switch to STEAVE for our deep narrator voice). Talk to me naturally—ask about Beauty & The Bug, SAHAJ (D011), MAC Auditions (D-310), E-Cell, Nakshatra 1-Week Fest, Gaming/Sports, or click Voice Intake!`,
      timestamp: 'Now',
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<SpeechRecLike | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  function stopAllAudio() {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (recRef.current) {
      try {
        recRef.current.stop();
      } catch {
        // ignore already stopped mic
      }
      recRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setListening(false);
  }

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: { ok?: boolean }) => {
        if (cancelled) return;
        if (data?.ok) {
          setNeuralReady(true);
          setVoiceStatusNote('Neural Voice API Connected (ChatGPT-Style Live Audio)');
        } else {
          setNeuralReady(false);
          setVoiceStatusNote('Text Chat Active (Voice service offline)');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setNeuralReady(false);
          setVoiceStatusNote('Text Chat Active (Connect mitverse_tts.py for neural audio)');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  async function speakNeural(text: string, activePersona: AssistantPersona) {
    if (!voiceEnabled || !neuralReady) return;
    try {
      if (abortRef.current) abortRef.current.abort();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
      const controller = new AbortController();
      abortRef.current = controller;
      const res = await fetch(
        `/api/tts?persona=${encodeURIComponent(activePersona)}&text=${encodeURIComponent(text)}`,
        { signal: controller.signal }
      );
      if (!res.ok || controller.signal.aborted) return;
      const blob = await res.blob();
      if (controller.signal.aborted) return;
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.volume = 0.72;
      audioRef.current = audio;
      setSpeaking(true);
      audio.onended = () => {
        setSpeaking(false);
        URL.revokeObjectURL(url);
      };
      audio.onerror = () => setSpeaking(false);
      await audio.play();
    } catch {
      setSpeaking(false);
    }
  }

  function buildReply(query: string, activePersona: AssistantPersona): Omit<ChatMessage, 'id' | 'timestamp'> {
    const q = query.toLowerCase();
    const who = activePersona === 'steave' ? 'STEAVE' : 'ALEX';

    // Handle active Voice Intake flow
    if (intakeStep === 1) {
      const picked: string[] = [];
      if (/(ai|ml|tech|coding|hack|web|cloud)/i.test(q)) picked.push('Artificial Intelligence', 'Hackathons');
      if (/(game|bgmi|val|minecraft|esport|gta|among)/i.test(q)) picked.push('Gaming & Esports');
      if (/(sport|cricket|football|hockey|basket)/i.test(q)) picked.push('Sports & Athletics');
      if (/(dance|music|fest|party|garba|holi|diwali|nakshatra)/i.test(q)) picked.push('Music & Cultural');
      if (picked.length === 0) picked.push('Hackathons', 'Music & Cultural');

      onUpdateUserInterests?.(picked);
      setIntakeStep(2);
      return {
        sender: activePersona,
        text: `Got it! I saved ${picked.join(', ')} to your profile. Which department or academic year are you in (e.g., First Year, SY Comp, TY Mech)?`,
      };
    }

    if (intakeStep === 2) {
      setIntakeStep(0);
      onUpdateUserInterests?.(user.interests, query);
      return {
        sender: activePersona,
        text: `Awesome—profile updated (${query})! I’ve tailored your MITVERSE recommendations. Want to explore Discover Events or jump straight to Clubs?`,
        action: { label: 'Open Personalized Home', section: 'home' },
      };
    }

    // Gaming / Esports / Sports
    if (/(bgmi|valorant|free fire|minecraft|fortnite|cod|call of duty|gta|roblox|fall guys|among us|gaming|esport)/i.test(q)) {
      return {
        sender: activePersona,
        text: `Our Gaming & Esports Arena features BGMI, Valorant, Free Fire, Call of Duty tournaments plus Minecraft, Fortnite, GTA V Online, Roblox, Fall Guys & Among Us lobbies!`,
        action: { label: 'Open Gaming & Sports Arena', section: 'gaming-sports' },
      };
    }

    if (/(cricket|football|hockey|basketball|sports)/i.test(q)) {
      return {
        sender: activePersona,
        text: `Our Sports Area covers Cricket, Football, Hockey, and Basketball leagues & floodlight matches on Campus Turf Grounds.`,
        action: { label: 'Open Sports Area', section: 'gaming-sports' },
      };
    }

    // Specific Poster Events & 1-Week Nakshatra
    if (/(beauty|bug|ragebait|cipher)/i.test(q)) {
      return {
        sender: activePersona,
        text: `Beauty & The Bug (GDG On Campus × CIPHER) is on 19th December (Saturday) for FY Students—choose Good UI or Ragebait UI! Fee: ₹69 Individual / ₹119 Duo.`,
        action: { label: 'Open Beauty & The Bug', section: 'discover' },
      };
    }

    if (/(sahaj|waves|d011|health)/i.test(q)) {
      return {
        sender: activePersona,
        text: `SAHAJ (Her Health, Our Voice) by GirlScript × Waves is on 18th December 2026 from 2:30 PM to 5:00 PM at D011 Classroom.`,
        action: { label: 'Open SAHAJ Event', section: 'discover' },
      };
    }

    if (/(mac|firodia|d-310|d310|audition|art circle)/i.test(q)) {
      return {
        sender: activePersona,
        text: `MAC Auditions (Journey to Firodia 2027) run 16–17 December at 5:00 PM in Venue D-310 for acting, dance, singing, music, writing, set design, backstage & social media!`,
        action: { label: 'Open MAC & Communities', section: 'communities' },
      };
    }

    if (/(e-cell|ecell|startup|entrepreneur|pitch)/i.test(q)) {
      return {
        sender: activePersona,
        text: `E-Cell hosts the Startup Ideathon & Pitch Arena, Founder Guest Lectures, and open recruitment for Incubation, Marketing & Tech roles!`,
        action: { label: 'Open Clubs & E-Cell', section: 'tech-clubs', clubId: 'ecell' },
      };
    }

    if (/(nakshatra|gathering|exhibition|1 week|one week)/i.test(q)) {
      return {
        sender: activePersona,
        text: `Nakshatra runs for 1 full week (7 days) with Dance battles, Annual Social Gathering, Art/Aero/E-Cell Exhibitions, Garba & Rhythm Night!`,
        action: { label: 'Open 7-Day Nakshatra Schedule', section: 'festivals' },
      };
    }

    // Parties & Festivals
    if (/(freshers|christmas|diwali|ganesh|chaturthi|holi|garba|nakshatra|ethnic|rhythm|party|fest)/i.test(q)) {
      return {
        sender: activePersona,
        text: `All parties (Freshers' Party, Christmas Party, Diwali Party) and festivals (Ganesh Chaturthi, Garba, Diwali, Holi, Nakshatra, Ethnic Day, Rhythm Night) live inside our Festivals & Parties hub!`,
        action: { label: 'Open Parties & Festivals', section: 'festivals' },
      };
    }

    // Club Leader / Discord Chat
    if (/(leader|apply|create club|start club|new club|recruit)/i.test(q)) {
      return {
        sender: activePersona,
        text: `You can propose a brand-new MIT AOE club or apply to open club recruitment roles in one click inside the Club Leader Portal!`,
        action: { label: 'Open Club Leader Hub', section: 'club-leader' },
      };
    }

    if (/(discord|chat|lfg|lounge|talk to students)/i.test(q)) {
      return {
        sender: activePersona,
        text: `Jump into our free Discord-style Campus Chat with channels like #general-mitaoe, #gaming-lfg, #tech-and-coding, and #campus-venues!`,
        action: { label: 'Open Campus Chat', section: 'chat' },
      };
    }

    // Specific Club lookup
    const matchedClub = clubs.find(
      (c) =>
        q.includes(c.shortName.toLowerCase()) ||
        q.includes(c.id.toLowerCase()) ||
        (c.id === 'gdg' && q.includes('google')) ||
        (c.id === 'gfg' && q.includes('geeksforgeeks')) ||
        (c.id === 'mitaero' && q.includes('aero'))
    );
    if (matchedClub) {
      return {
        sender: activePersona,
        text: `${matchedClub.name}: ${matchedClub.tagline}. Includes workshops, ${matchedClub.guestLectures.length} guest lecture concept(s), ${matchedClub.pastEvents.length} past events & ${matchedClub.openRoles.length} open recruitment roles.`,
        action: {
          label: `Open ${matchedClub.shortName}`,
          section: matchedClub.kind === 'tech' ? 'tech-clubs' : 'communities',
          clubId: matchedClub.id,
        },
      };
    }

    if (/(guest lecture|speaker|seminar)/i.test(q)) {
      return {
        sender: activePersona,
        text: `We have Guest Lectures across GirlScript, GDG, GFG, E-Cell, MAC & MITAOE Aero! Open any club or filter "Guest Lectures" in Events.`,
        action: { label: 'View Guest Lectures', section: 'discover', filterCategory: 'Guest Lectures' },
      };
    }

    if (/(notification|alert|unread)/i.test(q)) {
      const unread = notifications.filter((n) => !n.read).length;
      return {
        sender: activePersona,
        text: `You currently have ${unread} unread campus notification(s) and live event alerts in the top marquee.`,
        action: { label: 'Open Notifications', section: 'notifications' },
      };
    }

    // Helpful general conversational Q&A fallback (answers general student/study/hackathon questions cleanly too!)
    if (/(how|what|why|help|prepare|tip|advice|resume|study|project)/i.test(q)) {
      return {
        sender: activePersona,
        text: `Great question! As ${who} on MITVERSE, my tip: start with 1 workshop from GirlScript or GDG, pick 1 coding sprint with GFG, explore E-Cell pitch sessions, and join #tech-and-coding in Campus Chat to find project teammates!`,
        action: { label: 'Explore Tech Workshops', section: 'discover', filterCategory: 'Workshops' },
      };
    }

    return {
      sender: activePersona,
      text: `I'm ${who}! You can ask me anything about Beauty & The Bug, SAHAJ, MAC Auditions, E-Cell, Gaming (BGMI, Valorant, Minecraft, GTA V), Sports, Nakshatra 1-Week Fest, or click "Start Voice Intake" to tailor your feed!`,
      action: { label: 'Explore All Events', section: 'discover' },
    };
  }

  function sendPrompt(raw: string) {
    const text = raw.trim();
    if (!text) return;
    const userMsg: ChatMessage = {
      id: 'u-' + Date.now(),
      sender: 'user',
      text,
      timestamp: 'Just now',
    };
    const reply = buildReply(text, persona);
    const botMsg: ChatMessage = {
      ...reply,
      id: 'b-' + (Date.now() + 1),
      timestamp: 'Just now',
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
    speakNeural(reply.text, persona);
  }

  function startVoiceIntake() {
    setIntakeStep(1);
    const promptText = `Hi! Let's personalize MITVERSE for you. Tell me what you enjoy—Tech & AI, Esports Gaming, Sports, or Cultural Parties & Festivals?`;
    setMessages((prev) => [
      ...prev,
      { id: 'vi-' + Date.now(), sender: persona, text: promptText, timestamp: 'Now' },
    ]);
    speakNeural(promptText, persona);
  }

  function toggleListening() {
    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecLike;
      webkitSpeechRecognition?: new () => SpeechRecLike;
    };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) {
      setVoiceStatusNote('Mic Speech-to-Text unavailable in this browser; type your question below!');
      return;
    }
    try {
      const rec = new Ctor();
      recRef.current = rec;
      rec.lang = 'en-IN';
      rec.interimResults = false;
      setListening(true);
      rec.onresult = (ev) => {
        const spoken = ev.results?.[0]?.[0]?.transcript || '';
        setListening(false);
        if (spoken.trim()) sendPrompt(spoken);
      };
      rec.onerror = (ev) => {
        setListening(false);
        setVoiceStatusNote(`Mic blocked/unavailable (${ev.error}). Text chat works seamlessly.`);
      };
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
      setVoiceStatusNote('Could not start mic; use text input below.');
    }
  }

  return (
    <div className={`flex flex-col bg-[#0C0C16]/95 border border-white/15 rounded-3xl overflow-hidden shadow-2xl ${compact ? 'h-[540px]' : 'h-[650px]'}`}>
      {/* Persona Switcher & ChatGPT Voice Mode Toggle */}
      <div className="p-3.5 border-b border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPersona('steave');
              speakNeural('Hey, I am Steave! Ask me anything about MITVERSE.', 'steave');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
              persona === 'steave'
                ? 'bg-violet-600/35 border-violet-400 text-white'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-violet-400" />
            STEAVE
          </button>
          <button
            type="button"
            onClick={() => {
              setPersona('alex');
              speakNeural('Hi, I am Alex! Ready to help you explore MIT AOE.', 'alex');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
              persona === 'alex'
                ? 'bg-orange-500/25 border-orange-400 text-white'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-orange-400" />
            ALEX
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={startVoiceIntake}
            className="px-2.5 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-[11px] font-bold text-emerald-300 inline-flex items-center gap-1 cursor-pointer"
          >
            <UserPlus className="w-3 h-3" />
            Voice Intake
          </button>

          <button
            type="button"
            onClick={() => {
              setVoiceModeOpen((v) => {
                if (v) stopAllAudio();
                return !v;
              });
            }}
            className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
              voiceModeOpen
                ? 'bg-[#635BFF] text-white border-[#42D9E8]'
                : 'bg-white/[0.05] text-slate-300 border-white/10'
            }`}
          >
            <Radio className="w-3 h-3" />
            Voice Mode
          </button>

          {speaking && (
            <button
              type="button"
              onClick={stopAllAudio}
              className="px-2.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/50 text-[11px] font-bold text-rose-200 cursor-pointer"
              title="Stop Speaking Now"
            >
              Stop ■
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              stopAllAudio();
              setVoiceEnabled((v) => !v);
            }}
            className="p-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-slate-300 cursor-pointer"
            title="Toggle Voice Playback"
          >
            {voiceEnabled && neuralReady ? (
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-500" />
            )}
          </button>
        </div>
      </div>

      {/* Status Bar */}
      <div className="px-4 py-1.5 bg-black/30 border-b border-white/5 text-[10px] text-slate-400 flex items-center justify-between gap-2">
        <span className="truncate">{voiceStatusNote}</span>
        {speaking && <span className="text-emerald-400 font-mono font-bold animate-pulse">● SPEAKING</span>}
      </div>

      {/* ChatGPT-Style Interactive Voice Orb View */}
      {voiceModeOpen ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-6 bg-gradient-to-b from-violet-950/30 to-[#090912]">
          <motion.button
            type="button"
            onClick={toggleListening}
            animate={{
              scale: listening || speaking ? [1, 1.1, 1] : [1, 1.03, 1],
            }}
            transition={{ duration: listening || speaking ? 1.1 : 3, repeat: Infinity }}
            className={`w-36 h-36 rounded-full flex flex-col items-center justify-center gap-1 shadow-2xl cursor-pointer border-2 ${
              listening
                ? 'bg-emerald-500 text-slate-950 border-emerald-200 shadow-emerald-500/40'
                : persona === 'steave'
                ? 'bg-gradient-to-br from-violet-600 to-indigo-700 text-white border-violet-300 shadow-violet-600/40'
                : 'bg-gradient-to-br from-orange-500 to-fuchsia-600 text-white border-orange-300 shadow-orange-500/40'
            }`}
          >
            {listening ? <Mic className="w-9 h-9" /> : <Bot className="w-9 h-9" />}
            <span className="text-xs font-mono font-bold">
              {listening ? 'LISTENING' : speaking ? 'SPEAKING' : 'TAP TO TALK'}
            </span>
          </motion.button>
          <div className="space-y-1 max-w-sm">
            <div className="font-display font-bold text-lg text-white">
              {persona === 'steave' ? 'STEAVE Voice Mode' : 'ALEX Voice Mode'}
            </div>
            <p className="text-xs text-slate-300">
              {messages[messages.length - 1]?.text}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setVoiceModeOpen(false)}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer"
          >
            Back to Chat Transcript
          </button>
        </div>
      ) : (
        /* Messages List */
        <div ref={listRef} className="flex-1 p-4 space-y-3 overflow-y-auto">
          {messages.map((m) => {
            const isUser = m.sender === 'user';
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                    isUser
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white'
                      : 'bg-white/[0.06] border border-white/10 text-slate-200'
                  }`}
                >
                  {!isUser && (
                    <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider mb-1 text-violet-300">
                      <Bot className="w-3 h-3" />
                      {m.sender}
                    </div>
                  )}
                  <p>{m.text}</p>
                  {m.action && (
                    <button
                      type="button"
                      onClick={() => {
                        if (m.action?.clubId) {
                          onNavigate(m.action.section, { clubId: m.action.clubId });
                        } else if (m.action?.filterCategory) {
                          onNavigate(m.action.section, { filterCategory: m.action.filterCategory });
                        } else {
                          onNavigate(m.action!.section);
                        }
                      }}
                      className="mt-2.5 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-violet-600 text-white text-[11px] font-semibold transition cursor-pointer"
                    >
                      {m.action.label}
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Quick Prompts */}
      <div className="px-4 py-2 border-t border-white/5 flex gap-1.5 overflow-x-auto">
        {[
          'Tell me about Beauty & The Bug',
          'Show BGMI & Valorant esports',
          'What is Nakshatra 1-week fest?',
          'Tell me about MAC Auditions & E-Cell',
        ].map((qp) => (
          <button
            key={qp}
            type="button"
            onClick={() => sendPrompt(qp)}
            className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.10] border border-white/10 text-[11px] text-slate-300 whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="w-2.5 h-2.5 inline mr-1 text-orange-400" />
            {qp}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onOpenEvent(events[0].id)}
          className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.10] border border-white/10 text-[11px] text-violet-300 whitespace-nowrap cursor-pointer"
        >
          Open Nakshatra
        </button>
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt(input);
        }}
        className="p-3 border-t border-white/10 bg-black/30 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={toggleListening}
          aria-label="Toggle microphone"
          className={`p-2.5 rounded-xl border transition cursor-pointer ${
            listening
              ? 'bg-emerald-500 text-slate-950 border-emerald-300 animate-pulse'
              : 'bg-white/[0.05] text-slate-300 border-white/10 hover:bg-white/[0.10]'
          }`}
        >
          {listening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask ${persona.toUpperCase()} anything...`}
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-400"
        />

        <button
          type="submit"
          aria-label="Send"
          className="p-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-orange-500 text-white hover:brightness-110 transition cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

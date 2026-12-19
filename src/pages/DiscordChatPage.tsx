import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Hash, MessageSquare, Send, Users } from 'lucide-react';
import { DISCORD_CHANNELS } from '../data/mitaoeWorld';
import type { ChatRoomMessage, UserProfile } from '../types/campora';

interface DiscordChatPageProps {
  messages: ChatRoomMessage[];
  user: UserProfile;
  onSendMessage: (channel: string, text: string) => void;
  onReact: (messageId: string, emoji: string) => void;
}

const ONLINE_PEERS = [
  { name: 'Rohan Deshmukh', status: 'Computer Lab • Coding', color: 'bg-emerald-400' },
  { name: 'Ananya Sharma', status: 'GirlScript Coordinator', color: 'bg-emerald-400' },
  { name: 'Karan Patil', status: 'Valorant #gaming-lfg', color: 'bg-amber-400' },
  { name: 'Meera Kulkarni', status: 'Nakshatra & Menace', color: 'bg-emerald-400' },
  { name: 'Siddharth M.', status: 'Aero Lab', color: 'bg-emerald-400' },
];

export function DiscordChatPage({
  messages,
  user,
  onSendMessage,
  onReact,
}: DiscordChatPageProps) {
  const [activeChannel, setActiveChannel] = useState(DISCORD_CHANNELS[0].id);
  const [draft, setDraft] = useState('');
  const feedRef = useRef<HTMLDivElement>(null);

  const channelMeta = DISCORD_CHANNELS.find((c) => c.id === activeChannel) || DISCORD_CHANNELS[0];
  const visibleMessages = messages.filter((m) => m.channel === activeChannel);

  useEffect(() => {
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight, behavior: 'smooth' });
  }, [visibleMessages.length, activeChannel]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean) return;
    onSendMessage(activeChannel, clean);
    setDraft('');
  }

  return (
    <div className="space-y-6 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400">
          <MessageSquare className="w-4 h-4" />
          Open Campus Lounge (Discord-Style Demo)
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-extrabold text-white">
          MITVERSE Free Campus Chat
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Hang out across channels for Tech, Gaming LFG, Campus Venues, Festivals, and Club Recruitments. Saved in LocalStorage.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 rounded-3xl overflow-hidden border border-white/15 bg-[#0B0B14] shadow-2xl min-h-[580px]">
        {/* Left Channels Sidebar */}
        <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#080810] p-4 space-y-3">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 px-2">
            MIT AOE Channels
          </div>
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {DISCORD_CHANNELS.map((ch) => {
              const active = ch.id === activeChannel;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChannel(ch.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-violet-600/30 text-white border border-violet-400/40'
                      : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <Hash className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                  <span>{ch.name}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Message Stream */}
        <div className="lg:col-span-6 flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="px-5 py-3.5 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-2 font-display font-bold text-sm text-white">
              <Hash className="w-4 h-4 text-orange-400" />
              {channelMeta.name}
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">{channelMeta.desc}</p>
          </div>

          <div ref={feedRef} className="flex-1 p-5 space-y-4 overflow-y-auto max-h-[420px]">
            {visibleMessages.length === 0 ? (
              <div className="text-center py-12 text-xs text-slate-500">
                Be the first to say hello in #{channelMeta.name}!
              </div>
            ) : (
              visibleMessages.map((msg) => (
                <div key={msg.id} className="flex items-start gap-3 group">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-orange-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {msg.author.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-white">{msg.author}</span>
                      <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-[10px] font-mono text-violet-300">
                        {msg.badge}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">{msg.timestamp}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{msg.text}</p>
                    <div className="flex items-center gap-1.5 pt-1">
                      {(['🔥', '🎮', '👏'] as const).map((em) => {
                        const count = msg.reactions[em] || 0;
                        return (
                          <button
                            key={em}
                            type="button"
                            onClick={() => onReact(msg.id, em)}
                            className={`px-2 py-0.5 rounded-lg text-[11px] border transition cursor-pointer ${
                              count > 0
                                ? 'bg-violet-500/20 border-violet-400/35 text-white'
                                : 'bg-white/[0.03] border-white/10 text-slate-400 hover:bg-white/[0.08]'
                            }`}
                          >
                            {em} {count > 0 ? count : ''}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={submit} className="p-4 border-t border-white/10 bg-black/30 flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Message #${channelMeta.name} as ${user.name}...`}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-400"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-orange-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Send
            </button>
          </form>
        </div>

        {/* Right Online Campus Peers */}
        <aside className="lg:col-span-3 bg-[#080810] p-4 space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
            <Users className="w-3.5 h-3.5 text-emerald-400" />
            Campus Lobby (Demo)
          </div>
          <div className="space-y-2.5">
            {ONLINE_PEERS.map((p) => (
              <div key={p.name} className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.02]">
                <span className={`w-2 h-2 rounded-full ${p.color} shrink-0`} />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">{p.name}</div>
                  <div className="text-[10px] text-slate-400 truncate">{p.status}</div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

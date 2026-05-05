'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import type { Message } from '@/types';
import { formatDate } from '@/lib/utils';
import { Mail, MailOpen, Trash2, MailQuestion } from 'lucide-react';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const supabase = createClient();

  useEffect(() => {
    fetchMessages();
  }, []);

  async function fetchMessages() {
    setLoading(true);
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });
    setMessages((data as Message[]) || []);
    setLoading(false);
  }

  async function toggleReadStatus(id: string, currentStatus: boolean) {
    if (!supabase) return;
    await supabase
      .from('messages')
      .update({ is_read: !currentStatus })
      .eq('id', id);
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id ? { ...msg, is_read: !currentStatus } : msg
      )
    );
  }

  async function handleDelete(id: string) {
    if (!confirm('Yakin ingin menghapus pesan ini?')) return;
    if (!supabase) return;
    await supabase.from('messages').delete().eq('id', id);
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Pesan Masuk</h1>
        <p className="text-muted text-sm mt-1">
          Kelola pesan yang dikirim oleh pengunjung website Anda.
        </p>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {loading ? (
          <div className="p-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 shimmer rounded mb-3" />
            ))}
          </div>
        ) : messages.length === 0 ? (
          <div className="p-12 text-center">
            <MailQuestion className="w-12 h-12 text-muted/30 mx-auto mb-3" />
            <p className="text-muted">Belum ada pesan masuk.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Pengirim</th>
                  <th>Subjek & Pesan</th>
                  <th>Tanggal</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg) => (
                  <tr key={msg.id} className={!msg.is_read ? 'bg-primary/5' : ''}>
                    <td>
                      <div>
                        <div className={`font-medium ${!msg.is_read ? 'text-foreground' : 'text-muted'}`}>
                          {msg.name}
                        </div>
                        <div className="text-muted text-xs mt-0.5">
                          {msg.email}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="max-w-md">
                        <div className={`font-medium text-sm ${!msg.is_read ? 'text-foreground' : 'text-muted'}`}>
                          {msg.subject}
                        </div>
                        <div className="text-muted text-xs mt-1 truncate">
                          {msg.message}
                        </div>
                      </div>
                    </td>
                    <td className="text-muted text-xs whitespace-nowrap">
                      {formatDate(msg.created_at)}
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleReadStatus(msg.id, msg.is_read)}
                          className="p-2 rounded-lg text-muted hover:text-primary-light hover:bg-primary/10 transition-all"
                          aria-label={msg.is_read ? 'Tandai belum dibaca' : 'Tandai sudah dibaca'}
                          title={msg.is_read ? 'Tandai belum dibaca' : 'Tandai sudah dibaca'}
                        >
                          {msg.is_read ? (
                            <MailOpen className="w-4 h-4" />
                          ) : (
                            <Mail className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={() => handleDelete(msg.id)}
                          className="p-2 rounded-lg text-muted hover:text-danger hover:bg-danger/10 transition-all"
                          aria-label="Hapus pesan"
                          title="Hapus pesan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

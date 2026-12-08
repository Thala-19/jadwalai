import React, { useState } from 'react'
import {
  AlertIcon,
  BellIcon,
  CalendarIcon,
  ChatIcon,
  CheckIcon,
  ChevronDown,
  ChevronRight,
  ClockIcon,
  DotIcon,
  GridIcon,
  HistoryIcon,
  ListIcon,
  MicIcon,
  PenIcon,
  PinIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  SettingsIcon,
  SparkIcon,
  UsersIcon
} from './icons.jsx'

const navItems = [
  { label: 'Dashboard', icon: GridIcon, active: true },
  { label: 'Kalender & Agenda', icon: CalendarIcon },
  { label: 'Daftar Tugas', icon: ListIcon, badge: 8 },
  { label: 'Chatbot AI', icon: ChatIcon },
  { label: 'Projek Tim & Kolaborasi', icon: UsersIcon },
  { label: 'Riwayat & Persetujuan', icon: HistoryIcon },
  { label: 'Pengaturan', icon: SettingsIcon }
]

function Sidebar() {
  const [active, setActive] = useState('Dashboard')

  return (
    <aside className="sidebar">
      <nav className="nav">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = item.label === active
          return (
            <button
              key={item.label}
              className={`nav-item${isActive ? ' is-active' : ''}`}
              onClick={() => setActive(item.label)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
              {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
            </button>
          )
        })}
      </nav>

      <div className="team-card">
        <p className="team-card-label">Proyek Tim:</p>
        <button className="team-card-row">
          <span className="team-card-name">Web App Kelompok 3</span>
          <ChevronDown size={16} />
        </button>
        <p className="team-card-meta">Ketua Tim · 4 Anggota</p>
      </div>
    </aside>
  )
}

function Topbar() {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark">
          <CalendarIcon size={22} />
        </div>
        <div className="brand-text">
          <div className="brand-title">JadwalAI</div>
          <div className="brand-crumbs">
            <span>Asisten Jadwal &amp; Tugas Mahasiswa</span>
            <ChevronRight size={12} />
            <span>Dashboard</span>
            <ChevronRight size={12} />
            <span>Jadwal Mingguan</span>
          </div>
        </div>
      </div>

      <div className="topbar-search">
        <SearchIcon size={17} />
        <input type="text" placeholder="Cari tugas, agenda, atau tim..." aria-label="Cari" />
      </div>

      <div className="topbar-right">
        <div className="semester-chip">
          <CalendarIcon size={16} />
          <span>Semester 5 · Teknik Informatika</span>
        </div>

        <button className="btn-primary">
          <PlusIcon size={16} />
          <span>Tambah Tugas / Agenda</span>
        </button>

        <button className="icon-btn bell" aria-label="Notifikasi">
          <BellIcon size={20} />
          <span className="bell-dot" />
        </button>

        <div className="profile">
          <img
            className="avatar"
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80"
            alt="Brandon"
          />
          <div className="profile-text">
            <div className="profile-name">Brandon</div>
            <div className="profile-role">(Ketua Tim)</div>
          </div>
        </div>
      </div>
    </header>
  )
}

const agendaItems = [
  {
    id: 'kuliah-web',
    start: '08:00',
    end: '10:00',
    title: 'Kuliah Pemrograman Web',
    kind: 'fixed',
    place: 'Ruang 402'
  },
  {
    id: 'kuliah-db',
    start: '10:30',
    end: '12:30',
    title: 'Kelas Basis Data',
    kind: 'fixed',
    place: 'Lab 2'
  },
  {
    id: 'testing',
    start: '14:00',
    end: '16:00',
    title: 'Testing Backend',
    kind: 'ai',
    estimate: 'Estimasi: 2 Jam',
    deadline: 'Deadline: Jumat, 11 Des',
    status: 'Status: Menunggu Konfirmasi · Slot Bebas Bentrok'
  },
  {
    id: 'review',
    start: '16:30',
    end: '17:30',
    title: 'Review Draft Laporan',
    kind: 'ai',
    estimate: 'Estimasi: 1 Jam',
    deadline: 'Deadline: Sabtu, 12 Des'
  }
]

const tasks = [
  {
    id: 'testing',
    title: 'Testing backend',
    duration: '2 jam',
    deadline: 'Deadline: Jumat, 11 Des',
    priority: 'Tinggi',
    ai: 'Status: Alokasi AI (14:00)'
  },
  {
    id: 'wireframe',
    title: 'Revisi UI/UX Wireframe',
    duration: '3 jam',
    deadline: 'Deadline: Senin, 14 Des',
    priority: 'Sedang'
  },
  {
    id: 'presentasi',
    title: 'Persiapan Presentasi Kelompok',
    duration: '1.5 jam',
    deadline: 'Deadline: Rabu, 10 Des',
    priority: 'Tinggi'
  }
]

const stats = [
  { label: 'Total Tugas', value: '8' },
  { label: 'Estimasi Durasi', value: '14 Jam' },
  { label: 'Slot Kosong Hari Ini', value: '3.5 Jam' }
]

const ranges = ['Hari Ini', 'Pekan Ini', 'Bulan Ini']

const priorityClass = (value) =>
  value === 'Tinggi' ? 'priority-high' : 'priority-medium'

function SchedulePanel({ savedIds, onSave, checked, onToggle }) {
  const [range, setRange] = useState('Hari Ini')

  return (
    <section className="card schedule-card">
      <div className="card-head">
        <div>
          <h1 className="card-title">Jadwal &amp; Tugas Hari Ini</h1>
          <p className="card-subtitle">Senin, 8 Desember 2026</p>
        </div>
        <div className="segmented">
          {ranges.map((item) => (
            <button
              key={item}
              className={`segmented-item${range === item ? ' is-active' : ''}`}
              onClick={() => setRange(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="stats">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">{stat.value}</span>
          </div>
        ))}
        <div className="stat">
          <span className="stat-label">Status</span>
          <span className="stat-status">
            Bebas Bentrok
            <CheckIcon size={14} />
          </span>
        </div>
      </div>

      <h2 className="section-title">Agenda &amp; Slot Waktu (Hari Ini)</h2>

      <ol className="timeline">
        {agendaItems.map((item) => {
          const isSaved = savedIds.includes(item.id)
          const isAi = item.kind === 'ai'
          return (
            <li className="timeline-row" key={item.id}>
              <div className="timeline-time">
                <span className="time-start">{item.start}</span>
                <span className="time-end">- {item.end}</span>
              </div>
              <div
                className={`agenda${isAi ? ' agenda-ai' : ''}${
                  isAi && isSaved ? ' is-saved' : ''
                }`}
              >
                <div className="agenda-title">
                  {isAi ? <span className="ai-tag">[REKOMENDASI AI]</span> : null}
                  <span>{item.title}</span>
                </div>
                {isAi ? (
                  <div className="agenda-ai-body">
                    <div className="agenda-meta">
                      <span>{item.estimate}</span>
                      <span className="dot-sep">•</span>
                      <span>{item.deadline}</span>
                    </div>
                    <div className="agenda-status">
                      {isSaved
                        ? 'Status: Terjadwal · Menunggu persetujuan tim'
                        : item.status}
                    </div>
                  </div>
                ) : (
                  <div className="agenda-meta">
                    <span className="meta-item">
                      <CalendarIcon size={15} />
                      Agenda Tetap
                    </span>
                    <span className="meta-item">
                      <PinIcon size={15} />
                      {item.place}
                    </span>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      <div className="divider" />

      <h2 className="section-title">Daftar Tugas &amp; Backlog</h2>

      <ul className="backlog">
        {tasks.map((task) => {
          const isChecked = checked.includes(task.id)
          return (
            <li className="backlog-item" key={task.id}>
              <button
                className={`checkbox${isChecked ? ' is-checked' : ''}`}
                onClick={() => onToggle(task.id)}
                role="checkbox"
                aria-checked={isChecked}
                aria-label={`Tandai ${task.title} selesai`}
              >
                {isChecked ? <CheckIcon size={12} /> : null}
              </button>
              <div className="backlog-body">
                <div className={`backlog-title${isChecked ? ' is-done' : ''}`}>
                  {task.title}
                </div>
                <div className="backlog-meta">
                  <span className="meta-item">
                    <ClockIcon size={14} />
                    {task.duration}
                  </span>
                  <span className="meta-item">
                    <CalendarIcon size={14} />
                    {task.deadline}
                  </span>
                  <span className={`meta-item ${priorityClass(task.priority)}`}>
                    <DotIcon size={14} />
                    Prioritas: {task.priority}
                  </span>
                  {task.ai ? (
                    <span className="meta-item meta-ai">
                      <DotIcon size={14} />
                      {task.ai}
                    </span>
                  ) : null}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function AiPanel({ savedIds, onSave, onAdjust }) {
  const [messages, setMessages] = useState([
    {
      id: 'u1',
      role: 'user',
      time: '09:51',
      text: 'Aku cuma punya tiga jam hari ini, tugas mana yang harus aku dahulukan?'
    },
    { id: 'a1', role: 'assistant', recommendations: true }
  ])
  const [draft, setDraft] = useState('')

  const send = (event) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`
    setMessages((prev) => [
      ...prev,
      { id: `u-${prev.length}`, role: 'user', text, time },
      {
        id: `a-${prev.length}`,
        role: 'assistant',
        text: 'Siap, aku cek ketersediaan slotmu dulu. Rekomendasi baru akan muncul di panel agenda hari ini dalam beberapa detik.'
      }
    ])
    setDraft('')
  }

  const saved = savedIds.length > 0

  return (
    <section className="card ai-card">
      <div className="ai-head">
        <div className="ai-head-icon">
          <ChatIcon size={20} />
        </div>
        <div>
          <h2 className="ai-title">Asisten AI Penjadwalan</h2>
          <p className="ai-subtitle">
            <span className="online-dot" />
            Online · Siap bantu optimasi jadwalmu
          </p>
        </div>
      </div>

      <div className="chat">
        {messages.map((message) =>
          message.role === 'user' ? (
            <div className="msg-user" key={message.id}>
              <div className="bubble-user">{message.text}</div>
              <span className="msg-time">{message.time}</span>
            </div>
          ) : (
            <div className="msg-ai" key={message.id}>
              <div className="ai-avatar">
                <SparkIcon size={18} />
              </div>
              <div className="bubble-ai">
                {message.recommendations ? (
                  <>
                    <p>
                      Halo Brandon! Berdasarkan ketersediaan waktu 3 jam hari ini,
                      prioritas, dan tenggat tugasmu, berikut rekomendasi prioritas
                      pengerjaan:
                    </p>

                    <div className="rec-block">
                      <p className="rec-title">
                        <strong>1. Testing Backend (Estimasi 2 Jam)</strong>
                      </p>
                      <p className="rec-line">
                        <ClockIcon size={14} /> 14:00 - 16:00 | Deadline: Jumat (11
                        Des)
                      </p>
                      <p className="rec-line">
                        <SparkIcon size={14} /> Alasan: Deadline paling dekat di
                        antara tugas besar, butuh fokus penuh 2 jam, slot waktu
                        kosong.
                      </p>
                    </div>

                    <div className="rec-block">
                      <p className="rec-title">
                        <strong>2. Review Draft Laporan (Estimasi 1 Jam)</strong>
                      </p>
                      <p className="rec-line">
                        <ClockIcon size={14} /> 16:30 - 17:30 | Deadline: Sabtu (12
                        Des)
                      </p>
                      <p className="rec-line">
                        <SparkIcon size={14} /> Alasan: Mengisi sisa 1 jam waktu
                        luangmu hari ini sebelum jadwal malam.
                      </p>
                    </div>

                    <p className="rec-question">
                      Apakah kamu ingin memasukkan usulan ini ke jadwal?
                    </p>
                  </>
                ) : (
                  <p>{message.text}</p>
                )}

                {message.recommendations ? (
                  <div className="ai-actions">
                    <button
                      className={`btn-save${saved ? ' is-saved' : ''}`}
                      onClick={onSave}
                    >
                      <CheckIcon size={15} />
                      {saved ? 'Tersimpan di Jadwal' : 'Simpan ke Jadwal'}
                    </button>
                    <button className="btn-ghost" onClick={onAdjust}>
                      <PenIcon size={15} />
                      Sesuaikan Waktu
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          )
        )}

        <div className="ai-note">
          <AlertIcon size={16} />
          <p>
            Persetujuan Tim: Perubahan ini akan dicatat di Riwayat Tim Kelompok 3.
          </p>
        </div>
      </div>

      <form className="composer" onSubmit={send}>
        <textarea
          rows={1}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder='Tanya AI: "Cari slot kosong besok", "Tunda tugas testing"...'
          aria-label="Tanya AI"
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) send(event)
          }}
        />
        <div className="composer-actions">
          <button type="button" className="icon-btn" aria-label="Rekam suara">
            <MicIcon size={18} />
          </button>
          <button type="submit" className="send-btn" aria-label="Kirim">
            <SendIcon size={17} />
          </button>
        </div>
      </form>
    </section>
  )
}

export default function App() {
  const [savedIds, setSavedIds] = useState([])
  const [checked, setChecked] = useState([])

  const handleSave = () => {
    setSavedIds(['testing', 'review'])
  }

  const handleToggle = (id) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div className="app">
      <Topbar />
      <div className="shell">
        <Sidebar />
        <main className="main">
          <SchedulePanel
            savedIds={savedIds}
            checked={checked}
            onToggle={handleToggle}
          />
        </main>
        <div className="aside">
          <AiPanel
            savedIds={savedIds}
            onSave={handleSave}
            onAdjust={() => setSavedIds([])}
          />
        </div>
      </div>
    </div>
  )
}

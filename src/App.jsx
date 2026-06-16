import { useState } from 'react'
import { CreditCard, Users, Shield, Check, X, ChevronRight, Bell, LogOut, BarChart2, Settings, Zap, Star, Crown, TrendingUp, Download, Plus, Eye, EyeOff } from 'lucide-react'

const PLANS = [
  { id: 'free', name: 'Starter', price: 0, color: 'from-slate-600 to-slate-700', icon: Zap, features: ['5 projects', '2 team members', '1GB storage', 'Email support', null, null] },
  { id: 'pro', name: 'Pro', price: 29, color: 'from-indigo-600 to-violet-700', icon: Star, popular: true, features: ['Unlimited projects', '10 team members', '50GB storage', 'Priority support', 'Advanced analytics', null] },
  { id: 'enterprise', name: 'Enterprise', price: 99, color: 'from-amber-500 to-orange-600', icon: Crown, features: ['Unlimited projects', 'Unlimited members', '1TB storage', '24/7 support', 'Advanced analytics', 'Custom integrations'] },
]

const USERS = [
  { id: 1, name: 'Keerthi H', email: 'keerthi@billflow.app', role: 'admin', plan: 'enterprise', joined: '2026-01-15', spend: 1188 },
  { id: 2, name: 'Arjun Sharma', email: 'arjun@acme.co', role: 'user', plan: 'pro', joined: '2026-02-20', spend: 348 },
  { id: 3, name: 'Priya Nair', email: 'priya@startup.io', role: 'user', plan: 'pro', joined: '2026-03-10', spend: 232 },
  { id: 4, name: 'Dev Kumar', email: 'dev@tech.in', role: 'viewer', plan: 'free', joined: '2026-04-01', spend: 0 },
  { id: 5, name: 'Sneha Rao', email: 'sneha@design.co', role: 'user', plan: 'enterprise', joined: '2026-05-05', spend: 594 },
]

const INVOICES = [
  { id: 'INV-2026-006', date: '2026-06-01', amount: 99, status: 'paid', plan: 'Enterprise' },
  { id: 'INV-2026-005', date: '2026-05-01', amount: 99, status: 'paid', plan: 'Enterprise' },
  { id: 'INV-2026-004', date: '2026-04-01', amount: 99, status: 'paid', plan: 'Enterprise' },
  { id: 'INV-2026-003', date: '2026-03-01', amount: 29, status: 'paid', plan: 'Pro' },
  { id: 'INV-2026-002', date: '2026-02-01', amount: 29, status: 'paid', plan: 'Pro' },
  { id: 'INV-2026-001', date: '2026-01-01', amount: 0, status: 'paid', plan: 'Starter' },
]

const ROLE_COLORS = { admin: 'bg-violet-500/20 text-violet-400 border-violet-500/30', user: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30', viewer: 'bg-slate-500/20 text-slate-400 border-slate-500/30' }
const PLAN_COLORS = { enterprise: 'bg-amber-500/20 text-amber-400', pro: 'bg-indigo-500/20 text-indigo-400', free: 'bg-slate-500/20 text-slate-400' }
const NAV = [{ id: 'overview', label: 'Overview', icon: BarChart2 }, { id: 'billing', label: 'Billing', icon: CreditCard }, { id: 'users', label: 'Users', icon: Users }, { id: 'settings', label: 'Settings', icon: Settings }]

function Overview({ currentUser }) {
  const mrr = 99 * 2 + 29 * 2
  return (
    <div>
      <h1 className="text-2xl font-black text-white mb-1">Overview</h1>
      <p className="text-slate-500 text-sm mb-6">Welcome back, {currentUser.name.split(' ')[0]}</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[['Monthly Revenue', `₹${mrr.toLocaleString()}`, 'text-emerald-400', '+12%'], ['Active Users', USERS.length, 'text-indigo-400', '+2'], ['Enterprise Seats', '2', 'text-amber-400', 'stable'], ['Pro Seats', '2', 'text-violet-400', 'stable']].map(([l, v, c, d]) => (
          <div key={l} className="bg-[#1a1a24] border border-white/5 rounded-2xl p-4">
            <p className="text-xs text-slate-500 mb-1">{l}</p>
            <p className={`text-2xl font-black ${c}`}>{v}</p>
            <p className="text-[10px] text-slate-600 mt-1">{d}</p>
          </div>
        ))}
      </div>
      <div className="bg-[#1a1a24] border border-white/5 rounded-2xl p-5 mb-4">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2"><TrendingUp size={15} className="text-emerald-400"/>Revenue (Last 6 months)</h3>
        <div className="flex items-end gap-2 h-28">
          {[0, 29, 29, 99, 99, 99].map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full bg-gradient-to-t from-indigo-600 to-violet-600 rounded-t-md transition-all" style={{height: `${(v/99)*100}%`, minHeight: v > 0 ? '4px' : '2px', opacity: v === 0 ? 0.2 : 1}}/>
              <span className="text-[9px] text-slate-600">{'JFMAMJ'[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#1a1a24] border border-white/5 rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">Plan Distribution</h3>
        <div className="space-y-3">
          {[['Enterprise', 2, USERS.length, 'bg-amber-500'], ['Pro', 2, USERS.length, 'bg-indigo-500'], ['Free', 1, USERS.length, 'bg-slate-600']].map(([p, c, t, bg]) => (
            <div key={p}>
              <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">{p}</span><span className="text-slate-300">{c} users</span></div>
              <div className="w-full bg-white/5 rounded-full h-1.5"><div className={`${bg} h-1.5 rounded-full`} style={{width: `${(c/t)*100}%`}}/></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Billing({ currentPlan, onUpgrade }) {
  const plan = PLANS.find(p => p.id === currentPlan)
  return (
    <div>
      <h1 className="text-2xl font-black text-white mb-1">Billing</h1>
      <p className="text-slate-500 text-sm mb-6">Manage your subscription and invoices</p>
      <div className="bg-gradient-to-r from-indigo-600/20 to-violet-600/20 border border-indigo-500/30 rounded-2xl p-5 mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400 mb-1">Current Plan</p>
          <p className="text-xl font-black text-white">{plan.name}</p>
          <p className="text-sm text-slate-400">₹{plan.price}/month · Next billing: Jul 1, 2026</p>
        </div>
        <Crown className="text-amber-400" size={36}/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {PLANS.map(p => {
          const Icon = p.icon
          const isCurrent = p.id === currentPlan
          return (
            <div key={p.id} className={`relative bg-[#1a1a24] border rounded-2xl p-5 transition-all ${isCurrent ? 'border-indigo-500' : 'border-white/5 hover:border-white/15'}`}>
              {p.popular && <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[10px] bg-indigo-600 text-white px-3 py-0.5 rounded-full font-bold">POPULAR</span>}
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-3`}><Icon size={18} className="text-white"/></div>
              <h3 className="text-base font-bold text-white mb-1">{p.name}</h3>
              <p className="text-2xl font-black text-white mb-3">₹{p.price}<span className="text-sm font-normal text-slate-500">/mo</span></p>
              <ul className="space-y-1.5 mb-4">
                {p.features.map((f, i) => (
                  <li key={i} className={`text-xs flex items-center gap-2 ${f ? 'text-slate-300' : 'text-slate-600'}`}>
                    {f ? <Check size={11} className="text-emerald-400 flex-shrink-0"/> : <X size={11} className="flex-shrink-0"/>}
                    {f || 'Not included'}
                  </li>
                ))}
              </ul>
              <button onClick={() => !isCurrent && onUpgrade(p.id)} className={`w-full py-2 rounded-xl text-xs font-bold transition-colors ${isCurrent ? 'bg-white/5 text-slate-500 cursor-default' : `bg-gradient-to-r ${p.color} text-white hover:opacity-90`}`}>{isCurrent ? 'Current Plan' : 'Switch Plan'}</button>
            </div>
          )
        })}
      </div>
      <div className="bg-[#1a1a24] border border-white/5 rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center justify-between">Invoice History <button className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1"><Download size={11}/>Export</button></h3>
        <div className="space-y-2">
          {INVOICES.map(inv => (
            <div key={inv.id} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
              <div>
                <p className="text-sm text-slate-200 font-medium">{inv.id}</p>
                <p className="text-xs text-slate-500">{inv.date} · {inv.plan}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-white">₹{inv.amount}</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full">{inv.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function UsersPanel({ currentRole }) {
  const [users, setUsers] = useState(USERS)
  const isAdmin = currentRole === 'admin'
  const changeRole = (id, role) => setUsers(us => us.map(u => u.id === id ? { ...u, role } : u))
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-black text-white mb-1">Users</h1><p className="text-slate-500 text-sm">{users.length} members in your workspace</p></div>
        {isAdmin && <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-2"><Plus size={13}/>Invite User</button>}
      </div>
      <div className="bg-[#1a1a24] border border-white/5 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-5 gap-4 px-5 py-3 border-b border-white/5 text-[10px] text-slate-500 uppercase tracking-wider">
          <span className="col-span-2">User</span><span>Role</span><span>Plan</span><span>Spend</span>
        </div>
        {users.map(u => (
          <div key={u.id} className="grid grid-cols-5 gap-4 px-5 py-3.5 border-b border-white/5 last:border-0 items-center hover:bg-white/2 transition-colors">
            <div className="col-span-2 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{u.name.split(' ').map(n=>n[0]).join('')}</div>
              <div className="min-w-0"><p className="text-sm text-white font-medium truncate">{u.name}</p><p className="text-[10px] text-slate-500 truncate">{u.email}</p></div>
            </div>
            <div>
              {isAdmin ? (
                <select value={u.role} onChange={e => changeRole(u.id, e.target.value)} className={`text-[10px] px-2 py-1 rounded-lg border ${ROLE_COLORS[u.role]} bg-transparent focus:outline-none cursor-pointer`}>
                  <option value="admin">admin</option><option value="user">user</option><option value="viewer">viewer</option>
                </select>
              ) : (
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${ROLE_COLORS[u.role]}`}>{u.role}</span>
              )}
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded-full w-fit ${PLAN_COLORS[u.plan]}`}>{u.plan}</span>
            <span className="text-sm text-slate-300 font-medium">₹{u.spend.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SettingsPanel({ currentUser }) {
  const [notifications, setNotifications] = useState({ billing: true, usage: true, security: false })
  const [showKey, setShowKey] = useState(false)
  return (
    <div>
      <h1 className="text-2xl font-black text-white mb-6">Settings</h1>
      <div className="space-y-4">
        <div className="bg-[#1a1a24] border border-white/5 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">Profile</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xl font-black">{currentUser.name.split(' ').map(n=>n[0]).join('')}</div>
            <div>
              <p className="text-white font-bold">{currentUser.name}</p>
              <p className="text-slate-500 text-sm">{currentUser.email}</p>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border mt-1 inline-block ${ROLE_COLORS[currentUser.role]}`}>{currentUser.role}</span>
            </div>
          </div>
        </div>
        <div className="bg-[#1a1a24] border border-white/5 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2"><Bell size={14}/>Notifications</h3>
          {[['billing', 'Billing alerts', 'Payment receipts and upcoming charges'], ['usage', 'Usage alerts', 'When you approach plan limits'], ['security', 'Security alerts', 'Login attempts and account changes']].map(([k, label, desc]) => (
            <div key={k} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
              <div><p className="text-sm text-slate-200">{label}</p><p className="text-xs text-slate-500">{desc}</p></div>
              <button onClick={() => setNotifications(n => ({ ...n, [k]: !n[k] }))} className={`w-10 h-5 rounded-full transition-colors relative ${notifications[k] ? 'bg-indigo-600' : 'bg-white/10'}`}>
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${notifications[k] ? 'left-5' : 'left-0.5'}`}/>
              </button>
            </div>
          ))}
        </div>
        <div className="bg-[#1a1a24] border border-white/5 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2"><Shield size={14}/>API Key</h3>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-slate-300 font-mono">{showKey ? 'bf_live_xK7mP9qL2nR8sT4vW6yZ1aB3cD5eF0gH' : '••••••••••••••••••••••••••••••••••'}</div>
            <button onClick={() => setShowKey(s => !s)} className="p-2.5 bg-white/5 rounded-xl hover:bg-white/10 text-slate-400 transition-colors">{showKey ? <EyeOff size={14}/> : <Eye size={14}/>}</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState('overview')
  const [currentUser, setCurrentUser] = useState(USERS[0])
  const [currentPlan, setCurrentPlan] = useState('enterprise')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0f0f13] flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 w-56 bg-[#12121a] border-r border-white/5 flex flex-col z-40 transition-transform md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-5 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center"><CreditCard size={15} className="text-white"/></div>
            <span className="text-white font-black tracking-tight">BillFlow</span>
          </div>
        </div>
        <div className="p-3 flex-1">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => { setPage(id); setSidebarOpen(false) }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium mb-1 transition-colors ${page === id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
              <Icon size={16}/>{label}
            </button>
          ))}
        </div>
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">{currentUser.name.split(' ').map(n=>n[0]).join('')}</div>
            <div className="min-w-0"><p className="text-xs text-white font-semibold truncate">{currentUser.name}</p><p className="text-[10px] text-slate-500">{currentUser.role}</p></div>
          </div>
          <select value={currentUser.id} onChange={e => setCurrentUser(USERS.find(u => u.id === +e.target.value))} className="w-full bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-[10px] text-slate-300 focus:outline-none mb-2">
            {USERS.map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
          </select>
          <p className="text-[9px] text-slate-600 text-center">Switch users to test roles</p>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/60 z-30 md:hidden" onClick={() => setSidebarOpen(false)}/>}

      {/* Main */}
      <main className="flex-1 md:ml-56 min-h-screen">
        <header className="sticky top-0 bg-[#12121a]/80 backdrop-blur border-b border-white/5 px-4 py-3 flex items-center justify-between z-20">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 text-slate-400"><Shield size={18}/></button>
          <h2 className="text-sm font-semibold text-slate-300 capitalize hidden md:block">{page}</h2>
          <div className="flex items-center gap-2 ml-auto">
            <button className="p-2 rounded-xl hover:bg-white/5 text-slate-400"><Bell size={16}/></button>
          </div>
        </header>
        <div className="p-4 md:p-6 max-w-5xl mx-auto">
          {page === 'overview' && <Overview currentUser={currentUser}/>}
          {page === 'billing' && <Billing currentPlan={currentPlan} onUpgrade={setCurrentPlan}/>}
          {page === 'users' && <UsersPanel currentRole={currentUser.role}/>}
          {page === 'settings' && <SettingsPanel currentUser={currentUser}/>}
        </div>
      </main>
    </div>
  )
}

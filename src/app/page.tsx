'use client'

import { useState, useEffect } from 'react'
import { 
  Phone, 
  TrendingUp, 
  BookOpen, 
  Settings, 
  Trash2, 
  Plus, 
  Search,
  ChevronDown,
  Download,
  X,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Target,
  Calendar,
  User,
  Moon,
  Sun,
  ExternalLink
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Toast } from '@/components/Toast'
import { ScenarioCard } from '@/components/ScenarioCard'
import { StatCard } from '@/components/StatCard'
import { ObjectionItem } from '@/components/ObjectionItem'

interface CallLog {
  id: string
  date: string
  company: string
  industry: string
  gatekeeperType: string
  outcome: 'connect' | 'voicemail' | 'rejection' | 'meeting'
  notes: string
}

interface Scenario {
  id: string
  title: string
  industry: string
  context: string
  gatekeeperLine: string
  options: {
    id: string
    text: string
    result: 'success' | 'neutral' | 'failure'
    explanation: string
  }[]
}

interface Objection {
  id: string
  category: string
  text: string
  rebuttal: string
}

const INITIAL_LOGS: CallLog[] = [
  { id: '1', date: '2024-03-15', company: 'TechFlow Solutions', industry: 'SaaS', gatekeeperType: 'Executive Assistant', outcome: 'connect', notes: 'Used permission-based opener. Connected after stating specific value prop about reducing churn.' },
  { id: '2', date: '2024-03-15', company: 'MedCare Systems', industry: 'Healthcare', gatekeeperType: 'Receptionist', outcome: 'rejection', notes: 'Blocked immediately with "not interested." Need better healthcare-specific hook.' },
  { id: '3', date: '2024-03-14', company: 'Summit Financial', industry: 'Finance', gatekeeperType: 'Office Manager', outcome: 'meeting', notes: 'Referenced recent regulatory changes. EA booked 15-min call for Tuesday.' },
  { id: '4', date: '2024-03-14', company: 'BuildRight Construction', industry: 'Construction', gatekeeperType: 'Site Foreman', outcome: 'voicemail', notes: 'Left concise voicemail with specific ROI metric. Follow up in 48 hours.' },
  { id: '5', date: '2024-03-13', company: 'EduTech Learning', industry: 'Education', gatekeeperType: 'Department Secretary', outcome: 'connect', notes: 'Mentioned peer institution using our solution. Got transferred to decision maker.' },
  { id: '6', date: '2024-03-13', company: 'LogiTrans Shipping', industry: 'Logistics', gatekeeperType: 'Dispatch Manager', outcome: 'rejection', notes: '"We already have a vendor" objection. Didn\'t have strong enough differentiator.' },
  { id: '7', date: '2024-03-12', company: 'RetailMax Chain', industry: 'Retail', gatekeeperType: 'Buyer Assistant', outcome: 'meeting', notes: 'Referenced Q4 inventory challenges specific to their sector. Booked demo.' },
  { id: '8', date: '2024-03-12', company: 'LegalShield Partners', industry: 'Legal', gatekeeperType: 'Paralegal', outcome: 'voicemail', notes: 'Gatekeeper screening heavily. Left message emphasizing compliance benefits.' },
  { id: '9', date: '2024-03-11', company: 'ManufacturePro', industry: 'Manufacturing', gatekeeperType: 'Plant Manager', outcome: 'connect', notes: 'Direct approach worked. Manager appreciated no-nonsense pitch about efficiency gains.' },
  { id: '10', date: '2024-03-11', company: 'CloudNine Hosting', industry: 'Technology', gatekeeperType: 'IT Director', outcome: 'rejection', notes: 'Technical gatekeeper asked specific questions I couldn\'t answer. Need better prep.' },
  { id: '11', date: '2024-03-10', company: 'GreenEarth Energy', industry: 'Energy', gatekeeperType: 'Office Coordinator', outcome: 'meeting', notes: '42% connect rate achieved! Sustainability angle opened the door.' },
  { id: '12', date: '2024-03-10', company: 'HealthFirst Clinics', industry: 'Healthcare', gatekeeperType: 'Practice Manager', outcome: 'connect', notes: 'Referred by existing client. Warm intro beats cold every time.' }
]

const SCENARIOS: Scenario[] = [
  {
    id: 's1',
    title: 'The Skeptical Executive Assistant',
    industry: 'Technology',
    context: 'You\'re calling the VP of Sales at a mid-size SaaS company. The EA answers and immediately asks if this is a sales call.',
    gatekeeperLine: 'Is this a sales call? He doesn\'t take unsolicited pitches.',
    options: [
      { id: 's1a', text: 'Yes, it is. I\'m calling from XYZ Corp and we help companies increase revenue by 30%.', result: 'failure', explanation: 'You confirmed their suspicion and led with a generic pitch. The EA has heard this 50 times today. Blocked.' },
      { id: 's1b', text: 'I\'m actually not sure if we\'re a fit yet. I was hoping to learn about your current sales process first.', result: 'success', explanation: 'Disarming honesty + curiosity. You shifted from pitch to conversation. EA puts you through 60% of the time.' },
      { id: 's1c', text: 'It\'s not a pitch. I just wanted to send some information.', result: 'failure', explanation: 'Dishonesty destroys trust. When the information arrives and it\'s clearly sales material, you\'re blacklisted.' }
    ]
  },
  {
    id: 's2',
    title: 'The Healthcare Administrator',
    industry: 'Healthcare',
    context: 'Calling a medical practice about your patient scheduling software. The receptionist is trained to screen all vendors.',
    gatekeeperLine: 'Dr. Smith doesn\'t take unsolicited calls. Can you send an email?',
    options: [
      { id: 's2a', text: 'I understand. Would it help if I mentioned that Riverside Medical just implemented this and reduced no-shows by 40%?', result: 'success', explanation: 'Peer reference + specific metric. Healthcare professionals trust peer validation over generic claims.' },
      { id: 's2b', text: 'Sure, what\'s the best email?', result: 'neutral', explanation: 'You got the email, but you\'re now in the spam folder. 15% chance of response vs 42% connect rate.' },
      { id: 's2c', text: 'This is urgent regarding HIPAA compliance.', result: 'failure', explanation: 'Fake urgency is transparent and damages credibility. Never cry wolf in healthcare.' }
    ]
  },
  {
    id: 's3',
    title: 'The Financial Firm Gatekeeper',
    industry: 'Finance',
    context: 'Reaching out to a wealth management firm about portfolio analytics tools.',
    gatekeeperLine: 'He\'s in a meeting. Can I take a message?',
    options: [
      { id: 's3a', text: 'When would be a better time to reach him?', result: 'neutral', explanation: 'Standard approach. You\'ll likely get "call back later" with no specific time.' },
      { id: 's3b', text: 'I know he\'s busy. Would you be the right person to discuss how firms are handling the new SEC reporting requirements?', result: 'success', explanation: 'You acknowledged their time + offered value relevant to current regulatory changes. EA may engage directly.' },
      { id: 's3c', text: 'Tell him it\'s about making more money.', result: 'failure', explanation: 'Vague and unprofessional. This screams "rookie salesperson." Immediate dismissal.' }
    ]
  },
  {
    id: 's4',
    title: 'The Construction Site Office',
    industry: 'Construction',
    context: 'Calling a general contractor about project management software.',
    gatekeeperLine: 'We\'re good. We already have a system that works.',
    options: [
      { id: 's4a', text: 'What system are you using? I\'m curious if you\'re getting the mobile updates feature.', result: 'success', explanation: 'You acknowledged their existing solution and asked about a specific feature. Engages curiosity without insulting their choice.' },
      { id: 's4b', text: 'Your system is probably outdated. Ours is much better.', result: 'failure', explanation: 'Insulting their current solution triggers defensiveness. Construction values loyalty and proven reliability.' },
      { id: 's4c', text: 'Okay, thanks anyway.', result: 'neutral', explanation: 'You gave up too easily. At least ask for the name of the current system for your records.' }
    ]
  },
  {
    id: 's5',
    title: 'The Education Coordinator',
    industry: 'Education',
    context: 'Reaching out to a university about student engagement platforms.',
    gatekeeperLine: 'We\'re not looking for new solutions right now. Budget is tight.',
    options: [
      { id: 's5a', text: 'I understand budget constraints. Are you familiar with the new grant funding available for student retention tech?', result: 'success', explanation: 'You addressed the objection with specific value (grant info) that helps their budget issue.' },
      { id: 's5b', text: 'But this will save you money long term!', result: 'failure', explanation: '"But" is a confrontation word. Long-term savings don\'t solve immediate budget freezes.' },
      { id: 's5c', text: 'When do you review new vendors?', result: 'neutral', explanation: 'Standard timing question. You\'ll get a vague answer but can schedule a follow-up.' }
    ]
  },
  {
    id: 's6',
    title: 'The Retail Chain Buyer',
    industry: 'Retail',
    context: 'Trying to reach the purchasing manager for a regional retail chain.',
    gatekeeperLine: 'She only works with established vendors. We have a strict approved vendor list.',
    options: [
      { id: 's6a', text: 'How do I get on that list?', result: 'neutral', explanation: 'Direct but you\'ll get the runaround about RFP processes that happen once a year.' },
      { id: 's6b', text: 'I helped similar chains increase basket size by 15%. Would a 5-minute conversation hurt?', result: 'success', explanation: 'Specific metric + low time commitment. The "would it hurt" framing is disarming.' },
      { id: 's6c', text: 'I\'ll just call back next quarter.', result: 'failure', explanation: 'You gave away your power. They won\'t remember you next quarter.' }
    ]
  },
  {
    id: 's7',
    title: 'The Legal Secretary Shield',
    industry: 'Legal',
    context: 'Calling a law firm about practice management software.',
    gatekeeperLine: 'Send an email first. If he\'s interested, he\'ll reply.',
    options: [
      { id: 's7a', text: 'Does he actually read cold emails, or should I try reaching him at the conference next week?', result: 'success', explanation: 'You challenged the process respectfully and showed industry awareness (conference). Creates curiosity.' },
      { id: 's7b', text: 'What\'s his email?', result: 'neutral', explanation: 'You got the email but 98% chance it\'s ignored. Legal professionals are email overwhelmed.' },
      { id: 's7c', text: 'This is time sensitive regarding malpractice insurance.', result: 'failure', explanation: 'Fake urgency in legal is dangerous. If it\'s not true, you\'ve committed a serious credibility violation.' }
    ]
  },
  {
    id: 's8',
    title: 'The Manufacturing Plant Manager',
    industry: 'Manufacturing',
    context: 'Reaching out about supply chain optimization.',
    gatekeeperLine: 'He\'s on the floor. Leave a message with your company name.',
    options: [
      { id: 's8a', text: 'I\'ll try back later. What time is best?', result: 'neutral', explanation: 'Standard callback approach. Manufacturing floors have limited windows.' },
      { id: 's8b', text: 'Actually, I was hoping to get your perspective first. You\'re probably the one dealing with the daily inventory headaches.', result: 'success', explanation: 'You acknowledged their operational reality and offered to talk to them first. Flatters their expertise.' },
      { id: 's8c', text: 'Just tell him it\'s about increasing efficiency.', result: 'failure', explanation: 'Generic value prop. Manufacturing hears this daily. No differentiation.' }
    ]
  }
]

const OBJECTIONS: Objection[] = [
  { id: 'o1', category: 'Screening', text: 'Is this a sales call?', rebuttal: 'I\'m not sure if we\'re a fit yet. I was hoping to learn about your current process first. If it makes sense, we can talk next steps.' },
  { id: 'o2', category: 'Authority', text: 'You need to talk to someone else.', rebuttal: 'I\'d be happy to. Before I do, can you help me understand what criteria that person uses to evaluate vendors? I want to make sure I\'m prepared.' },
  { id: 'o3', category: 'Timing', text: 'Call back next quarter.', rebuttal: 'I understand timing is important. Before I follow up, what specifically changes next quarter that would make this conversation more relevant?' },
  { id: 'o4', category: 'Competition', text: 'We already have a vendor.', rebuttal: 'That\'s great - you\'re clearly serious about [solution]. Most companies I work with already have something in place. They typically use us to [specific differentiator]. Worth a 5-minute conversation?' },
  { id: 'o5', category: 'Budget', text: 'We don\'t have budget.', rebuttal: 'I hear that a lot. Companies in your industry often find that our solution pays for itself within [timeframe] through [specific savings]. Would that change the budget conversation?' },
  { id: 'o6', category: 'Interest', text: 'Not interested.', rebuttal: 'I understand. Can I ask what changed? Most [industry] companies I speak with are struggling with [pain point]. Are you not experiencing that?' },
  { id: 'o7', category: 'Process', text: 'Send me an email.', rebuttal: 'I\'d be happy to. So I send something relevant, what\'s your biggest challenge with [current process] right now?' },
  { id: 'o8', category: 'Gatekeeper', text: 'He\'s in a meeting.', rebuttal: 'I know he\'s busy. When would be the best time to catch him between meetings? I only need 2 minutes.' },
  { id: 'o9', category: 'Qualification', text: 'What is this regarding?', rebuttal: 'It\'s regarding [specific outcome]. I helped [similar company] achieve [result] and thought there might be a fit here.' },
  { id: 'o10', category: 'Rejection', text: 'We\'re all set.', rebuttal: 'Great to hear. Most companies say that until they see [specific feature/benefit]. Would you be open to seeing how we compare to your current setup?' },
  { id: 'o11', category: 'Authority', text: 'I\'m not the decision maker.', rebuttal: 'I appreciate you saying that. Who typically evaluates [solution type] decisions? And what\'s important to them when considering new vendors?' },
  { id: 'o12', category: 'Timing', text: 'Now\'s not a good time.', rebuttal: 'I understand. When would be better? Tuesday morning or Thursday afternoon?' },
  { id: 'o13', category: 'Competition', text: 'We\'re locked into a contract.', rebuttal: 'How long is that contract? Many companies layer us in now so they\'re ready to switch when it expires.' },
  { id: 'o14', category: 'Interest', text: 'Just send me your information.', rebuttal: 'I\'d love to, but I don\'t want to waste your time with generic info. What specifically are you looking to solve?' },
  { id: 'o15', category: 'Screening', text: 'How did you get this number?', rebuttal: 'Research. I noticed [specific trigger event] and thought it might be relevant to reach out.' }
]

export default function GatekeeperFlow() {
  const [activeTab, setActiveTab] = useState('scenarios')
  const [callLogs, setCallLogs] = useState<CallLog[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [userName, setUserName] = useState('Sales Professional')
  const [darkMode, setDarkMode] = useState(true)
  const [showAddLog, setShowAddLog] = useState(false)
  const [formData, setFormData] = useState({
    company: '',
    industry: '',
    gatekeeperType: '',
    outcome: 'connect' as const,
    notes: ''
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [scenarioCompleted, setScenarioCompleted] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const savedLogs = localStorage.getItem('gatekeeper_logs')
    const savedName = localStorage.getItem('gatekeeper_user')
    const savedMode = localStorage.getItem('gatekeeper_darkmode')
    
    if (savedLogs) {
      setCallLogs(JSON.parse(savedLogs))
    } else {
      setCallLogs(INITIAL_LOGS)
    }
    
    if (savedName) setUserName(savedName)
    if (savedMode) setDarkMode(JSON.parse(savedMode))
    
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('gatekeeper_logs', JSON.stringify(callLogs))
  }, [callLogs])

  useEffect(() => {
    localStorage.setItem('gatekeeper_user', userName)
  }, [userName])

  useEffect(() => {
    localStorage.setItem('gatekeeper_darkmode', JSON.stringify(darkMode))
  }, [darkMode])

  const handleDeleteLog = (id: string) => {
    setCallLogs(prev => prev.filter(log => log.id !== id))
    setToast({ message: 'Call log deleted', type: 'success' })
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!formData.company.trim()) errors.company = 'Company name is required'
    if (!formData.industry.trim()) errors.industry = 'Industry is required'
    if (!formData.gatekeeperType.trim()) errors.gatekeeperType = 'Gatekeeper type is required'
    return errors
  }

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault()
    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    const newLog: CallLog = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      ...formData
    }

    setCallLogs(prev => [newLog, ...prev])
    setFormData({ company: '', industry: '', gatekeeperType: '', outcome: 'connect', notes: '' })
    setFormErrors({})
    setShowAddLog(false)
    setToast({ message: 'Call logged successfully', type: 'success' })
  }

  const exportData = () => {
    const data = JSON.stringify(callLogs, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }

  const handleScenarioComplete = (scenarioId: string, result: 'success' | 'neutral' | 'failure') => {
    setScenarioCompleted(prev => ({ ...prev, [scenarioId]: true }))
    if (result === 'success') {
      setToast({ message: 'Perfect response! That\'s how you bypass the gatekeeper.', type: 'success' })
    }
  }

  const filteredLogs = callLogs.filter(log => 
    log.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.gatekeeperType.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
    if (sortBy === 'company') return a.company.localeCompare(b.company)
    if (sortBy === 'outcome') return a.outcome.localeCompare(b.outcome)
    return 0
  })

  const filteredObjections = OBJECTIONS.filter(obj => 
    obj.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    obj.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    obj.rebuttal.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalCalls = callLogs.length
  const connects = callLogs.filter(l => l.outcome === 'connect' || l.outcome === 'meeting').length
  const connectRate = totalCalls > 0 ? Math.round((connects / totalCalls) * 100) : 0
  const meetings = callLogs.filter(l => l.outcome === 'meeting').length
  const rejections = callLogs.filter(l => l.outcome === 'rejection').length

  const industryBreakdown = callLogs.reduce((acc, log) => {
    acc[log.industry] = (acc[log.industry] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  if (loading) {
    return (
      <div className="min-h-screen bg-base flex items-center justify-center">
        <div className="space-y-4 w-64">
          <div className="h-8 skeleton rounded" />
          <div className="h-32 skeleton rounded" />
          <div className="h-32 skeleton rounded" />
        </div>
      </div>
    )
  }

  return (
    <div className={cn('min-h-screen', darkMode ? 'dark' : '')}>
      <div className="min-h-screen bg-base text-primary aurora-bg">
        <nav className="sticky top-0 z-40 bg-base/80 backdrop-blur-md border-b border-border-default">
          <div className="max-w-5xl mx-auto px-4">
            <div className="flex items-center justify-between h-12">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-accent" />
                <span className="font-semibold text-sm tracking-tight">GatekeeperFlow</span>
              </div>
              
              <div className="flex items-center gap-1">
                {[
                  { id: 'scenarios', label: 'Scenarios', icon: Target },
                  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                  { id: 'objections', label: 'Scripts', icon: BookOpen },
                  { id: 'settings', label: 'Settings', icon: Settings }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium interactive',
                      activeTab === tab.id 
                        ? 'bg-accent/10 text-accent' 
                        : 'text-secondary hover:text-primary hover:bg-hover'
                    )}
                  >
                    <tab.icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-5xl mx-auto px-4 py-6">
          {activeTab === 'scenarios' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-semibold tracking-tight">Branching Scenarios</h1>
                  <p className="text-sm text-secondary mt-1">Practice realistic gatekeeper interactions. Choose wisely.</p>
                </div>
                <div className="text-xs text-tertiary">
                  {Object.keys(scenarioCompleted).length}/{SCENARIOS.length} completed
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {SCENARIOS.map(scenario => (
                  <ScenarioCard 
                    key={scenario.id} 
                    scenario={scenario} 
                    onComplete={(result) => handleScenarioComplete(scenario.id, result)}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-semibold tracking-tight">Connect Rate Tracker</h1>
                  <p className="text-sm text-secondary mt-1">Log your calls and track against the 42% benchmark.</p>
                </div>
                <button
                  onClick={() => setShowAddLog(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-accent text-black text-xs font-semibold rounded interactive hover:bg-accent-hover"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Log Call
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard title="Total Calls" value={totalCalls} />
                <StatCard 
                  title="Connect Rate" 
                  value={`${connectRate}%`}
                  subtitle="vs 42% benchmark"
                  trend={connectRate >= 42 ? 'up' : 'down'}
                  trendValue={connectRate >= 42 ? '+Above target' : 'Below target'}
                  accent={connectRate >= 42}
                />
                <StatCard title="Meetings Booked" value={meetings} />
                <StatCard title="Rejections" value={rejections} trend="neutral" />
              </div>

              {showAddLog && (
                <div className="bg-raised border border-border-default rounded-8 p-4 animate-slide-up">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold">Log New Call</h3>
                    <button onClick={() => setShowAddLog(false)} className="p-1 hover:bg-hover rounded">
                      <X className="w-4 h-4 text-secondary" />
                    </button>
                  </div>
                  <form onSubmit={handleAddLog} className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-tertiary mb-1">Company</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={e => setFormData({...formData, company: e.target.value})}
                        className={cn(
                          'w-full h-8 px-2 text-sm bg-base border rounded-8 interactive',
                          formErrors.company ? 'border-color-error' : 'border-border-default focus:border-accent'
                        )}
                        placeholder="e.g., Acme Corp"
                      />
                      {formErrors.company && <p className="text-xs text-color-error mt-1">{formErrors.company}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-tertiary mb-1">Industry</label>
                      <input
                        type="text"
                        value={formData.industry}
                        onChange={e => setFormData({...formData, industry: e.target.value})}
                        className={cn(
                          'w-full h-8 px-2 text-sm bg-base border rounded-8 interactive',
                          formErrors.industry ? 'border-color-error' : 'border-border-default focus:border-accent'
                        )}
                        placeholder="e.g., Healthcare"
                      />
                      {formErrors.industry && <p className="text-xs text-color-error mt-1">{formErrors.industry}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-tertiary mb-1">Gatekeeper Type</label>
                      <input
                        type="text"
                        value={formData.gatekeeperType}
                        onChange={e => setFormData({...formData, gatekeeperType: e.target.value})}
                        className={cn(
                          'w-full h-8 px-2 text-sm bg-base border rounded-8 interactive',
                          formErrors.gatekeeperType ? 'border-color-error' : 'border-border-default focus:border-accent'
                        )}
                        placeholder="e.g., Executive Assistant"
                      />
                      {formErrors.gatekeeperType && <p className="text-xs text-color-error mt-1">{formErrors.gatekeeperType}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-tertiary mb-1">Outcome</label>
                      <select
                        value={formData.outcome}
                        onChange={e => setFormData({...formData, outcome: e.target.value as any})}
                        className="w-full h-8 px-2 text-sm bg-base border border-border-default rounded-8 interactive focus:border-accent"
                      >
                        <option value="connect">Connect</option>
                        <option value="meeting">Meeting Booked</option>
                        <option value="voicemail">Voicemail</option>
                        <option value="rejection">Rejection</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-tertiary mb-1">Notes</label>
                      <textarea
                        value={formData.notes}
                        onChange={e => setFormData({...formData, notes: e.target.value})}
                        className="w-full h-16 px-2 py-1 text-sm bg-base border border-border-default rounded-8 interactive focus:border-accent resize-none"
                        placeholder="What worked or didn't work?"
                      />
                    </div>
                    <div className="md:col-span-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddLog(false)}
                        className="px-3 py-1.5 text-xs font-medium text-secondary hover:text-primary interactive"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-accent text-black text-xs font-semibold rounded interactive hover:bg-accent-hover"
                      >
                        Save Log
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="bg-raised border border-border-default rounded-8 overflow-hidden">
                <div className="p-4 border-b border-border-default flex items-center justify-between">
                  <h3 className="text-sm font-semibold">Recent Activity</h3>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 text-tertiary" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Search logs..."
                        className="h-7 pl-7 pr-3 text-xs bg-base border border-border-default rounded-8 interactive focus:border-accent w-48"
                      />
                    </div>
                    <select
                      value={sortBy}
                      onChange={e => setSortBy(e.target.value)}
                      className="h-7 px-2 text-xs bg-base border border-border-default rounded-8 interactive focus:border-accent"
                    >
                      <option value="date">Sort by Date</option>
                      <option value="company">Sort by Company</option>
                      <option value="outcome">Sort by Outcome</option>
                    </select>
                  </div>
                </div>
                
                {filteredLogs.length === 0 ? (
                  <div className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-base mb-3">
                      <Calendar className="w-5 h-5 text-tertiary" />
                    </div>
                    <p className="text-sm text-secondary">No call logs found</p>
                    <button
                      onClick={() => setShowAddLog(true)}
                      className="mt-2 text-xs text-accent hover:underline"
                    >
                      Add your first call
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-border-default">
                    {filteredLogs.slice(0, 10).map(log => (
                      <div key={log.id} className="p-4 flex items-start justify-between hover:bg-hover/50 interactive group">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-primary">{log.company}</span>
                            <span className="text-xs text-tertiary">• {log.industry}</span>
                            <span className={cn(
                              'text-xs px-1.5 py-0.5 rounded border',
                              log.outcome === 'connect' ? 'bg-accent/10 text-accent border-accent/20' :
                              log.outcome === 'meeting' ? 'bg-color-success/10 text-color-success border-color-success/20' :
                              log.outcome === 'rejection' ? 'bg-color-error/10 text-color-error border-color-error/20' :
                              'bg-base text-tertiary border-border-default'
                            )}>
                              {log.outcome}
                            </span>
                          </div>
                          <p className="text-xs text-secondary mb-1">Gatekeeper: {log.gatekeeperType}</p>
                          <p className="text-xs text-tertiary truncate">{log.notes}</p>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <span className="text-xs text-tertiary">{log.date}</span>
                          <button
                            onClick={() => handleDeleteLog(log.id)}
                            className="p-1.5 text-secondary hover:text-color-error hover:bg-color-error/10 rounded interactive opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {Object.keys(industryBreakdown).length > 0 && (
                <div className="bg-raised border border-border-default rounded-8 p-4">
                  <h3 className="text-sm font-semibold mb-3">Calls by Industry</h3>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(industryBreakdown).map(([industry, count]) => (
                      <div key={industry} className="flex items-center gap-1.5 px-2 py-1 bg-base rounded border border-border-default">
                        <span className="text-xs font-medium text-primary">{industry}</span>
                        <span className="text-xs text-accent font-semibold">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'objections' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-semibold tracking-tight">Objection Response Lookup</h1>
                  <p className="text-sm text-secondary mt-1">Instant access to proven counter-scripts by category.</p>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search objections..."
                    className="h-8 pl-9 pr-4 text-sm bg-raised border border-border-default rounded-8 interactive focus:border-accent w-64"
                  />
                </div>
              </div>

              <div className="space-y-2">
                {filteredObjections.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen className="w-8 h-8 text-tertiary mx-auto mb-2" />
                    <p className="text-sm text-secondary">No objections found matching "{searchQuery}"</p>
                  </div>
                ) : (
                  filteredObjections.map(obj => (
                    <ObjectionItem
                      key={obj.id}
                      category={obj.category}
                      objection={obj.text}
                      rebuttal={obj.rebuttal}
                    />
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 animate-fade-in max-w-2xl">
              <div>
                <h1 className="text-xl font-semibold tracking-tight">Settings</h1>
                <p className="text-sm text-secondary mt-1">Manage your profile and data.</p>
              </div>

              <div className="bg-raised border border-border-default rounded-8 p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                      <User className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">Profile</p>
                      <p className="text-xs text-tertiary">Update your display name</p>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={userName}
                    onChange={e => setUserName(e.target.value)}
                    className="h-8 px-3 text-sm bg-base border border-border-default rounded-8 interactive focus:border-accent w-48"
                  />
                </div>

                <div className="h-px bg-border-default" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-base flex items-center justify-center border border-border-default">
                      {darkMode ? <Moon className="w-4 h-4 text-tertiary" /> : <Sun className="w-4 h-4 text-tertiary" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">Dark Mode</p>
                      <p className="text-xs text-tertiary">Toggle appearance</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      'w-11 h-6 rounded-full interactive transition-colors',
                      darkMode ? 'bg-accent' : 'bg-border-default'
                    )}
                  >
                    <div className={cn(
                      'w-4 h-4 bg-white rounded-full shadow-sm transition-transform',
                      darkMode ? 'translate-x-6' : 'translate-x-1'
                    )} />
                  </button>
                </div>

                <div className="h-px bg-border-default" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-base flex items-center justify-center border border-border-default">
                      <Download className="w-4 h-4 text-tertiary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">Export Data</p>
                      <p className="text-xs text-tertiary">Copy call logs to clipboard</p>
                    </div>
                  </div>
                  <button
                    onClick={exportData}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-accent border border-accent/30 rounded interactive hover:bg-accent/10"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export JSON
                  </button>
                </div>
              </div>

              <div className="bg-raised/50 border border-border-default rounded-8 p-4">
                <div className="flex items-start gap-3">
                  <ExternalLink className="w-4 h-4 text-tertiary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-primary">Inspired by community feedback</p>
                    <p className="text-xs text-secondary mt-1">
                      This tool was built based on real challenges shared by B2B sales professionals on Reddit, 
                      including the viral "42% connect rate" methodology for bypassing gatekeepers through 
                      permission-based openers and peer referencing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    </div>
  )
}
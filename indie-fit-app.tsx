"use client";

import React, { useState } from 'react';
import { 
  MapPin, SlidersHorizontal, Dumbbell, Trophy, Heart, Clock, 
  Calendar, CreditCard, Camera, ChevronDown, Award, Eye, 
  Sparkles, CheckCircle2, Accessibility, ShieldCheck, Search, Plus,
  User, Star, MessageCircle, Phone
} from 'lucide-react';

// ==========================================
// MOCK DATA (Focusing on Birmingham, UK)
// ==========================================
const GYMS_DATA = [
  {
    id: 1,
    name: "Iron & Pulse CrossFit",
    type: "CrossFit / Functional",
    location: "Digbeth, Birmingham",
    price: "£65/mo",
    rating: 4.9,
    lat: 52.475,
    lng: -1.884,
    accessibility: ["Wheelchair Accessible Entrance", "Adaptive Equipment Available", "Step-free Showers"],
    equipment: ["15+ Olympic Lifting Platforms", "Rogue Rig System", "Concept2 Rowers & Bikes"],
    facilities: ["Showers", "Sauna", "Protein Bar", "Free Parking"],
    trainers: [
      { name: "Sarah Jenkins", specialty: "Olympic Lifting & Adaptive Fitness", certs: "CrossFit L3, Level 4 REPs Disability Specialist" },
      { name: "Marcus Vance", specialty: "High Intensity Conditioning", certs: "BSc Sports Science, CrossFit L2" }
    ]
  },
  {
    id: 2,
    name: "Apex Combat & Boxing",
    type: "MMA & Boxing",
    location: "Jewellery Quarter, Birmingham",
    price: "£45/mo",
    rating: 4.8,
    lat: 52.487,
    lng: -1.912,
    accessibility: ["Visual Aid Assistance", "Accessible Parking", "Ground Floor Access"],
    equipment: ["Full-size Competition Ring", "12 Heavy Bags", "Muay Thai Pads", "Grappling Mats"],
    facilities: ["Treatment Room", "Changing Rooms", "Ice Baths"],
    trainers: [
      { name: "Coach Dan 'Leon'", specialty: "Striking & Professional MMA", certs: "Former Pro Fighter, BBBoC Certified" }
    ]
  },
  {
    id: 3,
    name: "Serene Mind & Body Wellness",
    type: "Gymnasium & Wellness",
    location: "Edgbaston, Birmingham",
    price: "£80/mo",
    rating: 4.7,
    lat: 52.462,
    lng: -1.925,
    accessibility: ["Elevator to all floors", "Sensory-friendly Quiet Hours", "Assisted Pool Access hoist"],
    equipment: ["Technogym Biocircuit", "Pilates Reformers", "Premium Free Weights"],
    facilities: ["Hydrotherapy Pool", "Steam Room", "Organic Café", "Accessible Lockers"],
    trainers: [
      { name: "Elena Rostova", specialty: "Clinical Pilates & Rehabilitation", certs: "MSc Physiotherapy, Level 3 Pilates" }
    ]
  }
];

// ==========================================
// PERSONAL TRAINERS DATA
// ==========================================
const TRAINERS_DATA = [
  {
    id: 1,
    name: "Sarah Jenkins",
    specialty: "Olympic Lifting & Adaptive Fitness",
    certifications: ["CrossFit L3", "Level 4 REPs Disability Specialist", "First Aid Certified"],
    gym: "Iron & Pulse CrossFit",
    location: "Digbeth, Birmingham",
    rating: 4.9,
    reviews: 127,
    price: "£55/session",
    availability: "Mon-Fri: 6am-2pm",
    bio: "Former competitive weightlifter with 8+ years coaching experience. Passionate about making strength training accessible to everyone regardless of ability.",
    image: "/trainers/sarah.jpg"
  },
  {
    id: 2,
    name: "Marcus Vance",
    specialty: "High Intensity Conditioning",
    certifications: ["BSc Sports Science", "CrossFit L2", "Nutrition Coach"],
    gym: "Iron & Pulse CrossFit",
    location: "Digbeth, Birmingham",
    rating: 4.8,
    reviews: 89,
    price: "£50/session",
    availability: "Mon-Sat: 7am-8pm",
    bio: "Sports science graduate specialising in metabolic conditioning and fat loss. I'll push you to your limits safely.",
    image: "/trainers/marcus.jpg"
  },
  {
    id: 3,
    name: "Coach Dan 'Leon'",
    specialty: "Striking & Professional MMA",
    certifications: ["Former Pro Fighter", "BBBoC Certified", "Boxing Coach Level 3"],
    gym: "Apex Combat & Boxing",
    location: "Jewellery Quarter, Birmingham",
    rating: 5.0,
    reviews: 203,
    price: "£65/session",
    availability: "Tue-Sat: 10am-9pm",
    bio: "15 professional fights, now dedicated to training the next generation of fighters. From beginners to competition level.",
    image: "/trainers/dan.jpg"
  },
  {
    id: 4,
    name: "Elena Rostova",
    specialty: "Clinical Pilates & Rehabilitation",
    certifications: ["MSc Physiotherapy", "Level 3 Pilates", "Sports Massage Therapist"],
    gym: "Serene Mind & Body Wellness",
    location: "Edgbaston, Birmingham",
    rating: 4.9,
    reviews: 156,
    price: "£70/session",
    availability: "Mon-Fri: 8am-6pm",
    bio: "Chartered physiotherapist with expertise in injury rehabilitation and chronic pain management through movement therapy.",
    image: "/trainers/elena.jpg"
  },
  {
    id: 5,
    name: "James Okonkwo",
    specialty: "Strength & Powerlifting",
    certifications: ["UKSCA Accredited", "Powerlifting Coach Level 2", "Sports Psychology Cert"],
    gym: "Iron & Pulse CrossFit",
    location: "Digbeth, Birmingham",
    rating: 4.7,
    reviews: 64,
    price: "£45/session",
    availability: "Wed-Sun: 12pm-9pm",
    bio: "Regional powerlifting champion helping clients build raw strength and confidence. All experience levels welcome.",
    image: "/trainers/james.jpg"
  },
  {
    id: 6,
    name: "Priya Sharma",
    specialty: "Yoga & Mindfulness",
    certifications: ["RYT-500", "Meditation Teacher", "Prenatal Yoga Specialist"],
    gym: "Serene Mind & Body Wellness",
    location: "Edgbaston, Birmingham",
    rating: 4.8,
    reviews: 112,
    price: "£40/session",
    availability: "Mon-Sun: 6am-12pm",
    bio: "Bringing 12 years of yoga practice to help you find balance, flexibility, and inner peace through mindful movement.",
    image: "/trainers/priya.jpg"
  }
];

export default function IndieFitApp() {
  // Navigation & Onboarding States
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [currentTab, setCurrentTab] = useState('explore'); // explore, trainers, compare, routines, profile
  
  // Form / User State
  const [userData, setUserData] = useState({
    name: '',
    age: '',
    goal: 'Weight Loss',
    weight: '',
    disabilityFocus: false
  });

  // Functional features states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGym, setSelectedGym] = useState<number | null>(null);
  const [expandedTrainers, setExpandedTrainers] = useState<number | null>(null);
  const [bookingStatus, setBookingStatus] = useState<string | null>(null);
  
  // Trainer filter state
  const [trainerSpecialty, setTrainerSpecialty] = useState('All');
  
  // Alarm State
  const [alarmTime, setAlarmTime] = useState('06:30');
  const [isAlarmActive, setIsAlarmActive] = useState(false);
  
  // Weight & Photo Track State
  const [weightLogs, setWeightLogs] = useState([
    { date: '2026-05-10', weight: '84.2 kg', photo: '📸 Day 1 Shape' },
    { date: '2026-05-17', weight: '83.1 kg', photo: '📸 Week 1 Progress' }
  ]);
  const [newWeight, setNewWeight] = useState('');

  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userData.name && userData.age && userData.weight) {
      setIsOnboarded(true);
    }
  };

  const addWeightLog = () => {
    if (!newWeight) return;
    const today = new Date().toISOString().split('T')[0];
    setWeightLogs([
      { date: today, weight: `${newWeight} kg`, photo: '📸 Custom Uploaded Photo' },
      ...weightLogs
    ]);
    setNewWeight('');
  };

  // Filter Logic
  const filteredGyms = GYMS_DATA.filter(gym => {
    const matchesSearch = gym.name.toLowerCase().includes(searchQuery.toLowerCase()) || gym.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || gym.type.includes(selectedCategory);
    return matchesSearch && matchesCat;
  });

  if (!isOnboarded) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-4 py-8 font-sans">
        <div className="w-full max-w-md bg-zinc-900 border border-emerald-500/20 rounded-2xl p-6 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent text-3xl font-black tracking-wider">
              <Dumbbell className="text-emerald-400 stroke-[3]" /> INDIEFIT
            </div>
            <p className="text-zinc-400 text-sm">Personalised Gym Discovery • Launching in Birmingham</p>
          </div>

          <form onSubmit={handleOnboardingSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">Full Name</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Alex Morgan" 
                value={userData.name}
                onChange={(e) => setUserData({...userData, name: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">Age</label>
                <input 
                  type="number" 
                  required
                  placeholder="e.g. 28" 
                  value={userData.age}
                  onChange={(e) => setUserData({...userData, age: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">Current Weight (kg)</label>
                <input 
                  type="number" 
                  required
                  placeholder="e.g. 82" 
                  value={userData.weight}
                  onChange={(e) => setUserData({...userData, weight: e.target.value})}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">Primary Fitness Goal</label>
              <select 
                value={userData.goal}
                onChange={(e) => setUserData({...userData, goal: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400 transition"
              >
                <option>Weight Loss</option>
                <option>Functional Strength & CrossFit</option>
                <option>Combat Sports Conditioning</option>
                <option>Mobility & Active Rehabilitation</option>
              </select>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 flex items-start gap-3 mt-2">
              <input 
                type="checkbox" 
                id="disability"
                checked={userData.disabilityFocus}
                onChange={(e) => setUserData({...userData, disabilityFocus: e.target.checked})}
                className="mt-1 h-4 w-4 rounded border-zinc-800 bg-black text-emerald-500 focus:ring-emerald-500 focus:ring-offset-zinc-900"
              />
              <label htmlFor="disability" className="text-xs text-zinc-300 leading-relaxed cursor-pointer">
                <span className="font-semibold text-white block mb-0.5 flex items-center gap-1">
                  <Accessibility className="w-3.5 h-3.5 text-cyan-400" /> Prioritise Accessibility Options
                </span>
                Check this to surface detailed facilities with structural ramps, step-free setups, and adaptive personal coaches.
              </label>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-black font-bold py-3 px-4 rounded-xl text-sm transition mt-6 shadow-lg shadow-emerald-500/10"
            >
              Generate Personalised Experience
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans pb-24">
      {/* Top Navigation Strip */}
      <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent font-black text-xl tracking-wider">INDIEFIT</span>
          <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full font-semibold border border-emerald-500/20">BIRMINGHAM HUB</span>
        </div>
        
        <div className="flex items-center gap-4 text-xs text-zinc-400">
          <div className="hidden md:block">
            Welcome, <span className="text-white font-medium">{userData.name}</span> 🎯 <span className="text-emerald-400">{userData.goal}</span>
          </div>
          <div className="bg-zinc-900 px-2 py-1 rounded border border-zinc-800 flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${isAlarmActive ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-600'}`}></div>
            <span>Alarm: {alarmTime}</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 mt-6">
        
        {/* TAB 1: DISCOVER & MAP HOOK */}
        {currentTab === 'explore' && (
          <div className="space-y-6">
            {/* Search Engine Headers */}
            <div className="bg-gradient-to-br from-zinc-900 to-black p-4 rounded-2xl border border-zinc-800 space-y-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
                  <input 
                    type="text" 
                    placeholder="Search regional micro-gyms, zones, postcodes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400 text-white"
                  />
                </div>
                
                {/* Horizontal Category Pill Selector */}
                <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
                  {['All', 'CrossFit', 'MMA', 'Wellness'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs font-medium border whitespace-nowrap transition ${
                        selectedCategory === cat 
                          ? 'bg-emerald-500 border-emerald-400 text-black font-bold' 
                          : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {userData.disabilityFocus && (
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-2.5 flex items-center gap-2 text-xs text-cyan-300">
                  <Accessibility className="w-4 h-4 flex-shrink-0" />
                  <span>Showing results with complete step-free access/specialised adaptive coaches first.</span>
                </div>
              )}
            </div>

            {/* Visual Grid Layout: Map Representation vs Gym Listing */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Simulated Interactive Map Component */}
              <div className="lg:col-span-7 space-y-4">
                <div className="relative h-96 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-inner flex flex-col justify-between p-4">
                  
                  {/* Mock Map Visual Background Layout Elements */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-full h-0.5 bg-zinc-700 transform rotate-12"></div>
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-zinc-700 transform -rotate-6"></div>
                    <div className="absolute top-0 left-1/3 w-0.5 h-full bg-zinc-700 transform rotate-45"></div>
                    <div className="absolute top-10 left-10 w-24 h-24 rounded-full border border-zinc-800"></div>
                    <div className="absolute bottom-20 right-20 w-48 h-48 rounded-full border border-zinc-800"></div>
                  </div>

                  {/* Top Map Context Info */}
                  <div className="relative z-10 bg-zinc-950/90 border border-zinc-800 p-2 rounded-lg max-w-max text-[11px] flex items-center gap-2 backdrop-blur-sm">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-zinc-300">Map Viewport: Central Birmingham Core Cluster</span>
                  </div>

                  {/* Live Render Map Pins matching mock dataset coordinates */}
                  <div className="relative w-full h-full">
                    {filteredGyms.map((gym) => (
                      <button
                        key={gym.id}
                        onClick={() => setSelectedGym(gym.id)}
                        className={`absolute p-2 rounded-xl border flex items-center gap-1.5 text-xs transition duration-200 transform -translate-x-1/2 -translate-y-1/2 ${
                          selectedGym === gym.id
                            ? 'bg-emerald-400 text-black border-white scale-110 font-bold z-20 shadow-lg shadow-emerald-400/20'
                            : 'bg-zinc-950 text-white border-zinc-800 hover:border-emerald-400 z-10'
                        }`}
                        style={{ 
                          top: gym.id === 1 ? '40%' : gym.id === 2 ? '25%' : '70%', 
                          left: gym.id === 1 ? '35%' : gym.id === 2 ? '65%' : '45%' 
                        }}
                      >
                        <Dumbbell className="w-3.5 h-3.5" />
                        <span>{gym.name.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>

                  {/* Zoom Action UI Element */}
                  <div className="relative z-10 flex justify-end gap-1">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col text-xs font-bold">
                      <button className="px-3 py-1.5 border-b border-zinc-800 hover:bg-zinc-900">+</button>
                      <button className="px-3 py-1.5 hover:bg-zinc-900">-</button>
                    </div>
                  </div>
                </div>

                {/* Quick Info Box for Selected Location */}
                {selectedGym && (
                  (() => {
                    const target = GYMS_DATA.find(g => g.id === selectedGym);
                    if (!target) return null;
                    return (
                      <div className="bg-zinc-900 border-l-4 border-emerald-400 p-4 rounded-xl space-y-2 animate-fadeIn">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-white text-sm">{target.name}</h4>
                            <p className="text-xs text-zinc-400">{target.location}</p>
                          </div>
                          <span className="text-emerald-400 font-bold text-sm bg-black px-2 py-0.5 rounded border border-zinc-800">{target.price}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {target.accessibility.slice(0, 2).map((acc, i) => (
                            <span key={i} className="text-[10px] bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-800/30">♿ {acc}</span>
                          ))}
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>

              {/* Right Column: Dynamic Profile List Engine */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" /> Matches Found ({filteredGyms.length})
                </h3>

                {filteredGyms.map((gym) => (
                  <div key={gym.id} className="bg-zinc-950 border border-zinc-900 hover:border-zinc-800 rounded-2xl p-4 space-y-4 transition">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10 mb-1 inline-block">{gym.type}</span>
                        <h4 className="font-bold text-lg text-white">{gym.name}</h4>
                        <p className="text-xs text-zinc-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-zinc-500" /> {gym.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-black text-lg">{gym.price}</div>
                        <div className="text-[11px] text-zinc-500">Standard Pass</div>
                      </div>
                    </div>

                    {/* Collapsible Dropdown for Personal Trainers Subsystem */}
                    <div className="border border-zinc-900 rounded-xl bg-zinc-900/40 overflow-hidden">
                      <button 
                        onClick={() => setExpandedTrainers(expandedTrainers === gym.id ? null : gym.id)}
                        className="w-full px-3 py-2 text-xs flex justify-between items-center bg-zinc-900/80 hover:bg-zinc-900 text-zinc-300 transition"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <Award className="w-3.5 h-3.5 text-cyan-400" /> Affiliated Personal Trainers ({gym.trainers.length})
                        </span>
                        <ChevronDown className={`w-3.5 h-3.5 transform transition-transform ${expandedTrainers === gym.id ? 'rotate-180' : ''}`} />
                      </button>

                      {expandedTrainers === gym.id && (
                        <div className="p-3 bg-zinc-950/60 divide-y divide-zinc-900 text-xs space-y-2.5">
                          {gym.trainers.map((pt, idx) => (
                            <div key={idx} className="pt-2 first:pt-0">
                              <div className="font-bold text-white flex justify-between">
                                <span>{pt.name}</span>
                                <span className="text-[10px] font-normal text-emerald-400 bg-emerald-500/5 px-1.5 py-0.2 rounded border border-emerald-500/10">{pt.specialty}</span>
                              </div>
                              <p className="text-[11px] text-zinc-400 mt-1 italic">Credentials: {pt.certs}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Segmented Purchase Flow Actions */}
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      <button 
                        onClick={() => setBookingStatus(`Day pass booked for ${gym.name}`)}
                        className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-medium text-xs py-2 rounded-xl transition"
                      >
                        Day Pass
                      </button>
                      <button 
                        onClick={() => setBookingStatus(`Class seat reserved at ${gym.name}`)}
                        className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-medium text-xs py-2 rounded-xl transition"
                      >
                        Book Class
                      </button>
                      <button 
                        onClick={() => setBookingStatus(`Membership processing for ${gym.name}`)}
                        className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-bold text-xs py-2 rounded-xl transition shadow-sm"
                      >
                        Join Gym
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: PERSONAL TRAINERS */}
        {currentTab === 'trainers' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-bold tracking-tight">Personal Trainers</h2>
              <p className="text-zinc-400 text-sm">Connect with certified professionals to accelerate your fitness journey.</p>
            </div>

            {/* Specialty Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {['All', 'Strength', 'Boxing/MMA', 'Wellness', 'Cardio'].map((spec) => (
                <button
                  key={spec}
                  onClick={() => setTrainerSpecialty(spec)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    trainerSpecialty === spec
                      ? 'bg-emerald-500 text-black'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>

            {/* Trainers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TRAINERS_DATA
                .filter((trainer) => {
                  if (trainerSpecialty === 'All') return true;
                  if (trainerSpecialty === 'Strength') return trainer.specialty.toLowerCase().includes('strength') || trainer.specialty.toLowerCase().includes('lifting') || trainer.specialty.toLowerCase().includes('conditioning');
                  if (trainerSpecialty === 'Boxing/MMA') return trainer.specialty.toLowerCase().includes('mma') || trainer.specialty.toLowerCase().includes('striking') || trainer.specialty.toLowerCase().includes('boxing');
                  if (trainerSpecialty === 'Wellness') return trainer.specialty.toLowerCase().includes('pilates') || trainer.specialty.toLowerCase().includes('yoga') || trainer.specialty.toLowerCase().includes('rehabilitation');
                  if (trainerSpecialty === 'Cardio') return trainer.specialty.toLowerCase().includes('conditioning') || trainer.specialty.toLowerCase().includes('intensity');
                  return true;
                })
                .map((trainer) => (
                  <div
                    key={trainer.id}
                    className="bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all group"
                  >
                    {/* Trainer Header */}
                    <div className="p-5 space-y-4">
                      <div className="flex items-start gap-4">
                        {/* Avatar */}
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-zinc-800 flex items-center justify-center flex-shrink-0">
                          <User className="w-8 h-8 text-emerald-400" />
                        </div>
                        
                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-white text-base truncate">{trainer.name}</h3>
                          <p className="text-emerald-400 text-xs font-medium mt-0.5">{trainer.specialty}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                              <span className="text-white text-xs font-bold">{trainer.rating}</span>
                            </div>
                            <span className="text-zinc-600 text-xs">({trainer.reviews} reviews)</span>
                          </div>
                        </div>

                        {/* Price Badge */}
                        <div className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg">
                          <span className="text-emerald-400 font-bold text-sm">{trainer.price}</span>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="text-zinc-400 text-xs leading-relaxed">{trainer.bio}</p>

                      {/* Certifications */}
                      <div className="flex flex-wrap gap-1.5">
                        {trainer.certifications.slice(0, 3).map((cert, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-zinc-900 border border-zinc-800 rounded-md text-[10px] text-zinc-400"
                          >
                            <Award className="w-3 h-3 text-cyan-400" />
                            {cert}
                          </span>
                        ))}
                      </div>

                      {/* Location & Availability */}
                      <div className="flex items-center gap-4 text-xs text-zinc-500 pt-2 border-t border-zinc-900">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{trainer.gym}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{trainer.availability}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex border-t border-zinc-900">
                      <button
                        onClick={() => setBookingStatus(`Message sent to ${trainer.name}! They will respond within 24 hours.`)}
                        className="flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-semibold text-zinc-400 hover:text-white hover:bg-zinc-900 transition border-r border-zinc-900"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Message
                      </button>
                      <button
                        onClick={() => setBookingStatus(`Booking request sent to ${trainer.name}! Check your email for confirmation.`)}
                        className="flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-semibold bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-black transition"
                      >
                        <Calendar className="w-4 h-4" />
                        Book Session
                      </button>
                    </div>
                  </div>
                ))}
            </div>

            {/* Empty State */}
            {TRAINERS_DATA.filter((trainer) => {
              if (trainerSpecialty === 'All') return true;
              if (trainerSpecialty === 'Strength') return trainer.specialty.toLowerCase().includes('strength') || trainer.specialty.toLowerCase().includes('lifting') || trainer.specialty.toLowerCase().includes('conditioning');
              if (trainerSpecialty === 'Boxing/MMA') return trainer.specialty.toLowerCase().includes('mma') || trainer.specialty.toLowerCase().includes('striking') || trainer.specialty.toLowerCase().includes('boxing');
              if (trainerSpecialty === 'Wellness') return trainer.specialty.toLowerCase().includes('pilates') || trainer.specialty.toLowerCase().includes('yoga') || trainer.specialty.toLowerCase().includes('rehabilitation');
              if (trainerSpecialty === 'Cardio') return trainer.specialty.toLowerCase().includes('conditioning') || trainer.specialty.toLowerCase().includes('intensity');
              return true;
            }).length === 0 && (
              <div className="text-center py-12 text-zinc-500">
                <User className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">No trainers found for this specialty.</p>
                <button 
                  onClick={() => setTrainerSpecialty('All')}
                  className="mt-3 text-emerald-400 text-xs font-semibold hover:underline"
                >
                  View all trainers
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: DETAILED SPECIFICATIONS & COMPARISON GRID MATRIX */}
        {currentTab === 'compare' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-xl font-bold tracking-tight">Granular Facility Matrix</h2>
              <p className="text-zinc-400 text-sm">Directly mapping spatial parameters, structural accessibility frameworks, and localized heavy hardware assets.</p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-900 shadow-2xl bg-zinc-950">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-zinc-900 border-b border-zinc-800 text-zinc-400 uppercase font-semibold tracking-wider">
                    <th className="p-4">Gym Name</th>
                    <th className="p-4">Pricing Anchor</th>
                    <th className="p-4">Accessibility Architecture</th>
                    <th className="p-4">Specialised Hardware Lineup</th>
                    <th className="p-4">Secondary Comforts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900 text-zinc-300">
                  {GYMS_DATA.map((gym) => (
                    <tr key={gym.id} className="hover:bg-zinc-900/50 transition">
                      <td className="p-4 font-bold text-white text-sm">{gym.name}<span className="block text-[11px] font-normal text-zinc-500">{gym.type}</span></td>
                      <td className="p-4 font-mono font-bold text-emerald-400 text-sm">{gym.price}</td>
                      <td className="p-4">
                        <ul className="space-y-1">
                          {gym.accessibility.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-1 text-[11px]"><CheckCircle2 className="w-3 h-3 text-cyan-400 flex-shrink-0" /> {item}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4">
                        <ul className="space-y-1">
                          {gym.equipment.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-1 text-[11px]"><Dumbbell className="w-3 h-3 text-emerald-400 flex-shrink-0" /> {item}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4 text-zinc-400">{gym.facilities.join(' • ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: ALARM & MOTIVATIONAL HOOK ENGINE */}
        {currentTab === 'routines' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Alarm Architecture Panel */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 space-y-6">
              <div className="flex items-center gap-2">
                <Clock className="text-emerald-400 w-5 h-5" />
                <h3 className="font-bold text-lg">IndieFit Accountability Alarm</h3>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Set your internal target alarm trigger. When active, IndieFit sends a high-priority push reminder tracking local morning classes or personal training slots in Birmingham.
              </p>

              <div className="bg-zinc-900/60 rounded-xl p-4 border border-zinc-800/80 flex items-center justify-between">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-zinc-500 mb-1">Trigger Execution</label>
                  <input 
                    type="time" 
                    value={alarmTime}
                    onChange={(e) => setAlarmTime(e.target.value)}
                    className="bg-black border border-zinc-700 text-white font-mono font-bold text-2xl px-2 py-1 rounded-lg focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <button
                  onClick={() => setIsAlarmActive(!isAlarmActive)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition ${
                    isAlarmActive 
                      ? 'bg-emerald-400 text-black shadow-md shadow-emerald-400/20' 
                      : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                  }`}
                >
                  {isAlarmActive ? 'ALARM ACTIVE' : 'ENGAGE ALARM'}
                </button>
              </div>

              {isAlarmActive && (
                <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 flex-shrink-0 animate-spin" />
                  <span>Configured. Morning activation ensures application login bonuses and check-in confirmation routes.</span>
                </div>
              )}
            </div>

            {/* Daily Weight Loss Tracker & Camera Roll Capture Interface */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 space-y-6">
              <div className="flex items-center gap-2">
                <Camera className="text-cyan-400 w-5 h-5" />
                <h3 className="font-bold text-lg">Progress Vault & Camera Upload</h3>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Log metrics sequentially to establish baseline comparisons. Upload a mirror capture to construct your historic visual progression slider inside IndieFit.
              </p>

              <div className="flex gap-2">
                <input 
                  type="number" 
                  placeholder="Today's Weight (kg)" 
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400 text-white flex-1"
                />
                <button 
                  onClick={addWeightLog}
                  className="bg-zinc-900 border border-zinc-800 hover:border-cyan-400 px-3 py-2 rounded-xl text-xs font-bold text-cyan-400 flex items-center gap-1 transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Log Metric
                </button>
              </div>

              {/* Simulated Camera Feed / Roll Trigger */}
              <div className="border border-dashed border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900/40 rounded-xl p-4 text-center cursor-pointer group transition">
                <div className="mx-auto w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center mb-2 group-hover:scale-105 transition">
                  <Camera className="w-4 h-4 text-zinc-400" />
                </div>
                <span className="block text-xs font-medium text-zinc-300">Access Native Camera Roll</span>
                <span className="block text-[10px] text-zinc-500 mt-0.5">Supports PNG, JPEG up to 10MB</span>
              </div>

              {/* Render Logs Array */}
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {weightLogs.map((log, index) => (
                  <div key={index} className="flex justify-between items-center p-2.5 bg-zinc-900/50 border border-zinc-900 rounded-xl text-xs">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 block">{log.date}</span>
                      <span className="font-medium text-zinc-400">{log.photo}</span>
                    </div>
                    <span className="font-bold text-white bg-black px-2 py-1 rounded border border-zinc-800 font-mono">{log.weight}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: USER CENTRAL REHAB / PROFILE DATA */}
        {currentTab === 'profile' && (
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 max-w-xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center font-black text-black text-xl">
                {userData.name.charAt(0).toUpperCase() || 'I'}
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">{userData.name || 'IndieFit User'}</h3>
                <p className="text-xs text-zinc-400">Birmingham Regional Account Tier</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 block text-[10px] uppercase font-bold tracking-wider">Metrics Snapshot</span>
                <p className="font-bold text-white mt-1">{userData.age} Years Old • {userData.weight} kg Baseline</p>
              </div>
              <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                <span className="text-zinc-500 block text-[10px] uppercase font-bold tracking-wider">Target Objective</span>
                <p className="font-bold text-emerald-400 mt-1">{userData.goal}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <h4 className="font-bold text-zinc-400 uppercase tracking-widest text-[10px]">App Engine Directives</h4>
              <div className="bg-black border border-zinc-900 p-3 rounded-xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Accessibility Overrides</span>
                  <span className={userData.disabilityFocus ? "text-cyan-400 font-bold" : "text-zinc-600"}>
                    {userData.disabilityFocus ? "ENGAGED" : "INACTIVE"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Geographic Base Hub</span>
                  <span className="text-white font-medium">Birmingham, West Midlands</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Expansion Pipeline Access</span>
                  <span className="text-zinc-500 italic">London & Manchester Locked</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Global Status Banner Alert notifications hook */}
      {bookingStatus && (
        <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50 bg-zinc-900 border-2 border-emerald-500/40 text-white p-3.5 rounded-xl shadow-2xl flex justify-between items-center text-xs animate-slideUp">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{bookingStatus}</span>
          </div>
          <button onClick={() => setBookingStatus(null)} className="text-zinc-400 hover:text-white uppercase font-bold text-[10px] tracking-wider ml-2">Dismiss</button>
        </div>
      )}

      {/* Bottom Sticky Tab Controller Strip */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-950/95 border-t border-zinc-900 py-2.5 px-4">
        <div className="max-w-lg mx-auto flex justify-between items-center">
          <button 
            onClick={() => setCurrentTab('explore')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium transition ${currentTab === 'explore' ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-400'}`}
          >
            <MapPin className="w-5 h-5" />
            <span>Explore</span>
          </button>
          
          <button 
            onClick={() => setCurrentTab('trainers')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium transition ${currentTab === 'trainers' ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-400'}`}
          >
            <User className="w-5 h-5" />
            <span>Trainers</span>
          </button>
          
          <button 
            onClick={() => setCurrentTab('compare')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium transition ${currentTab === 'compare' ? 'text-cyan-400' : 'text-zinc-500 hover:text-zinc-400'}`}
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Compare</span>
          </button>
          
          <button 
            onClick={() => setCurrentTab('routines')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium transition ${currentTab === 'routines' ? 'text-emerald-400' : 'text-zinc-500 hover:text-zinc-400'}`}
          >
            <Clock className="w-5 h-5" />
            <span>Habits</span>
          </button>
          
          <button 
            onClick={() => setCurrentTab('profile')}
            className={`flex flex-col items-center gap-1 text-[10px] font-medium transition ${currentTab === 'profile' ? 'text-zinc-200' : 'text-zinc-500 hover:text-zinc-400'}`}
          >
            <div className="w-5 h-5 rounded-full bg-zinc-800 text-zinc-400 text-[9px] flex items-center justify-center border border-zinc-700 font-bold">
              {userData.name.charAt(0).toUpperCase() || 'U'}
            </div>
            <span>Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

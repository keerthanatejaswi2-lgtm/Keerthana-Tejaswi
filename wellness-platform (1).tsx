            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Enhanced Mood Trend */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" />
                    Mood Journey
                  </h3>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">Live</span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={moodEntries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{fontSize: 12}} tickFormatter={(date) => new Date(date).getDate()} />
                    <YAxis domain={[1, 5]} tick={{fontSize: 12}} />
                    <Tooltip 
                      labelFormatter={(date) => new Date(date).toLocaleDateString()}
                      formatter={(value) => [value, 'Mood']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="mood" 
                      stroke="#6366f1" 
                      strokeWidth={3}
                      dot={{fill: '#6366f1', strokeWidth: 2, r: 6}}
                      activeDot={{r: 8}}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Wellness Metrics */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-300">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-indigo-600" />
                  Wellness Overview
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={moodEntries.slice(-7)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{fontSize: 12}} tickFormatter={(date) => new Date(date).getDate()} />
                    <YAxis domain={[1, 5]} tick={{fontSize: 12}} />
                    <Tooltip labelFormatter={(date) => new Date(date).toLocaleDateString()} />
                    <Bar dataKey="energy" fill="#10b981" name="Energy" />
                    <Bar dataKey="sleep" fill="#6366f1" name="Sleep" />
                    <Bar dataKey="stress" fill="#ef4444" name="Stress" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Calendar, TrendingUp, Heart, Brain, Target, Sun, Moon, Activity, Smile, Frown, Meh, Star, BookOpen, Users, Coffee } from 'lucide-react';

const WellnessPlatform = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [moodEntries, setMoodEntries] = useState([
    { date: '2025-09-07', mood: 4, energy: 3, stress: 2, sleep: 4, note: 'Had a productive day at work' },
    { date: '2025-09-08', mood: 3, energy: 4, stress: 3, sleep: 3, note: 'Feeling a bit overwhelmed' },
    { date: '2025-09-09', mood: 5, energy: 5, stress: 1, sleep: 5, note: 'Great day! Spent time with friends' },
    { date: '2025-09-10', mood: 2, energy: 2, stress: 4, sleep: 2, note: 'Difficult day, work stress high' },
    { date: '2025-09-11', mood: 4, energy: 3, stress: 2, sleep: 4, note: 'Feeling better after meditation' },
    { date: '2025-09-12', mood: 4, energy: 4, stress: 2, sleep: 3, note: 'Balanced day, good workout' },
    { date: '2025-09-13', mood: 5, energy: 4, stress: 1, sleep: 4, note: 'Excited for the weekend!' }
  ]);
  
  const [todayMood, setTodayMood] = useState({
    mood: null,
    energy: null,
    stress: null,
    sleep: null,
    note: ''
  });

  const [showMoodEntry, setShowMoodEntry] = useState(false);

  // Sentiment Analysis Function
  const analyzeSentiment = (text) => {
    const positiveWords = ['great', 'good', 'happy', 'excited', 'productive', 'better', 'friends', 'love', 'amazing', 'wonderful', 'excellent', 'fantastic'];
    const negativeWords = ['difficult', 'stress', 'overwhelmed', 'tired', 'sad', 'anxious', 'worried', 'bad', 'terrible', 'awful', 'frustrated'];
    
    const words = text.toLowerCase().split(' ');
    let positiveCount = 0;
    let negativeCount = 0;
    
    words.forEach(word => {
      if (positiveWords.some(pw => word.includes(pw))) positiveCount++;
      if (negativeWords.some(nw => word.includes(nw))) negativeCount++;
    });
    
    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  };

  // Generate Personalized Recommendations
  const generateRecommendations = () => {
    const recentEntries = moodEntries.slice(-7);
    const avgMood = recentEntries.reduce((sum, entry) => sum + entry.mood, 0) / recentEntries.length;
    const avgStress = recentEntries.reduce((sum, entry) => sum + entry.stress, 0) / recentEntries.length;
    const avgEnergy = recentEntries.reduce((sum, entry) => sum + entry.energy, 0) / recentEntries.length;
    const avgSleep = recentEntries.reduce((sum, entry) => sum + entry.sleep, 0) / recentEntries.length;

    const recommendations = [];
    
    if (avgMood < 3) {
      recommendations.push({
        type: 'mood',
        title: 'Boost Your Mood',
        suggestion: 'Try spending 10 minutes in nature or call a friend you care about',
        icon: <Smile className="w-5 h-5" />
      });
    }
    
    if (avgStress > 3) {
      recommendations.push({
        type: 'stress',
        title: 'Manage Stress',
        suggestion: 'Practice deep breathing exercises or try a 5-minute meditation',
        icon: <Brain className="w-5 h-5" />
      });
    }
    
    if (avgEnergy < 3) {
      recommendations.push({
        type: 'energy',
        title: 'Increase Energy',
        suggestion: 'Take a short walk or do some light stretching exercises',
        icon: <Activity className="w-5 h-5" />
      });
    }
    
    if (avgSleep < 3) {
      recommendations.push({
        type: 'sleep',
        title: 'Improve Sleep',
        suggestion: 'Establish a bedtime routine and avoid screens 1 hour before bed',
        icon: <Moon className="w-5 h-5" />
      });
    }
    
    // General wellness recommendations
    recommendations.push({
      type: 'general',
      title: 'Practice Gratitude',
      suggestion: 'Write down 3 things you\'re grateful for today',
      icon: <Heart className="w-5 h-5" />
    });
    
    return recommendations.slice(0, 4);
  };

  const handleMoodSubmit = () => {
    if (todayMood.mood && todayMood.energy && todayMood.stress && todayMood.sleep) {
      const today = new Date().toISOString().split('T')[0];
      const newEntry = {
        date: today,
        ...todayMood
      };
      
      setMoodEntries(prev => {
        const filtered = prev.filter(entry => entry.date !== today);
        return [...filtered, newEntry].sort((a, b) => new Date(a.date) - new Date(b.date));
      });
      
      setTodayMood({ mood: null, energy: null, stress: null, sleep: null, note: '' });
      setShowMoodEntry(false);
    }
  };

  const getMoodIcon = (mood) => {
    if (mood >= 4) return <Smile className="w-6 h-6 text-green-500" />;
    if (mood >= 3) return <Meh className="w-6 h-6 text-yellow-500" />;
    return <Frown className="w-6 h-6 text-red-500" />;
  };

  const getMoodColor = (mood) => {
    if (mood >= 4) return '#10b981';
    if (mood >= 3) return '#f59e0b';
    return '#ef4444';
  };

  const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const moodDistribution = [
    { name: 'Great (5)', value: moodEntries.filter(e => e.mood === 5).length, color: '#10b981' },
    { name: 'Good (4)', value: moodEntries.filter(e => e.mood === 4).length, color: '#22d3ee' },
    { name: 'Okay (3)', value: moodEntries.filter(e => e.mood === 3).length, color: '#f59e0b' },
    { name: 'Poor (1-2)', value: moodEntries.filter(e => e.mood <= 2).length, color: '#ef4444' }
  ].filter(item => item.value > 0);

  const recommendations = generateRecommendations();

  const ScaleSelector = ({ label, value, onChange, icon }) => (
    <div className="mb-6">
      <div className="flex items-center mb-3">
        {icon}
        <label className="ml-2 text-sm font-medium text-gray-700">{label}</label>
      </div>
      <div className="flex space-x-2">
        {[1, 2, 3, 4, 5].map(num => (
          <button
            key={num}
            onClick={() => onChange(num)}
            className={`w-12 h-12 rounded-full border-2 transition-all ${
              value === num 
                ? 'border-indigo-500 bg-indigo-500 text-white' 
                : 'border-gray-300 bg-white text-gray-600 hover:border-indigo-300'
            }`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-100 p-2 rounded-lg">
                <Brain className="w-8 h-8 text-indigo-600" />
              </div>

              {/* Quick Access to Relaxation */}
              <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Sun className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Feeling stressed?</h4>
                      <p className="text-sm text-gray-600">Try our relaxation videos to calm your mind</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentView('relax')}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Relax Now
                  </button>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">MindWell</h1>
                <p className="text-sm text-gray-600">Your Personal Wellness Companion</p>
              </div>
            </div>
            
            <nav className="flex space-x-1">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: <TrendingUp className="w-4 h-4" /> },
                { id: 'checkin', label: 'Check-in', icon: <Heart className="w-4 h-4" /> },
                { id: 'insights', label: 'Insights', icon: <Target className="w-4 h-4" /> }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                    currentView === item.id
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Dashboard View */}
        {currentView === 'dashboard' && (
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { 
                  title: 'Current Streak', 
                  value: '7 days', 
                  icon: <Star className="w-6 h-6 text-yellow-500" />,
                  color: 'bg-yellow-50 border-yellow-200'
                },
                { 
                  title: 'Avg Mood', 
                  value: (moodEntries.reduce((sum, e) => sum + e.mood, 0) / moodEntries.length).toFixed(1), 
                  icon: getMoodIcon(moodEntries.reduce((sum, e) => sum + e.mood, 0) / moodEntries.length),
                  color: 'bg-green-50 border-green-200'
                },
                { 
                  title: 'Weekly Goal', 
                  value: '6/7 check-ins', 
                  icon: <Target className="w-6 h-6 text-indigo-500" />,
                  color: 'bg-indigo-50 border-indigo-200'
                },
                { 
                  title: 'Insights', 
                  value: `${recommendations.length} tips`, 
                  icon: <BookOpen className="w-6 h-6 text-purple-500" />,
                  color: 'bg-purple-50 border-purple-200'
                }
              ].map((stat, idx) => (
                <div key={idx} className={`p-6 rounded-2xl border-2 ${stat.color}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </div>
                    {stat.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Mood Trend */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" />
                  Mood Trend (7 Days)
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={moodEntries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{fontSize: 12}} tickFormatter={(date) => new Date(date).getDate()} />
                    <YAxis domain={[1, 5]} tick={{fontSize: 12}} />
                    <Tooltip 
                      labelFormatter={(date) => new Date(date).toLocaleDateString()}
                      formatter={(value) => [value, 'Mood']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="mood" 
                      stroke="#6366f1" 
                      strokeWidth={3}
                      dot={{fill: '#6366f1', strokeWidth: 2, r: 6}}
                      activeDot={{r: 8}}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Wellness Metrics */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-indigo-600" />
                  Wellness Overview
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={moodEntries.slice(-7)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{fontSize: 12}} tickFormatter={(date) => new Date(date).getDate()} />
                    <YAxis domain={[1, 5]} tick={{fontSize: 12}} />
                    <Tooltip labelFormatter={(date) => new Date(date).toLocaleDateString()} />
                    <Bar dataKey="energy" fill="#10b981" name="Energy" />
                    <Bar dataKey="sleep" fill="#6366f1" name="Sleep" />
                    <Bar dataKey="stress" fill="#ef4444" name="Stress" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border">
              <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
                <Target className="w-5 h-5 mr-2 text-indigo-600" />
                Personalized Recommendations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendations.map((rec, idx) => (
                  <div key={idx} className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                    <div className="flex items-start space-x-3">
                      <div className="bg-white p-2 rounded-lg shadow-sm">
                        {rec.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{rec.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{rec.suggestion}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Check-in View */}
        {currentView === 'checkin' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg border">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Daily Check-in</h2>
                <p className="text-gray-600">How are you feeling today?</p>
              </div>

              <div className="space-y-8">
                <ScaleSelector 
                  label="Mood" 
                  value={todayMood.mood}
                  onChange={(value) => setTodayMood(prev => ({...prev, mood: value}))}
                  icon={<Smile className="w-5 h-5 text-green-500" />}
                />

                <ScaleSelector 
                  label="Energy Level" 
                  value={todayMood.energy}
                  onChange={(value) => setTodayMood(prev => ({...prev, energy: value}))}
                  icon={<Sun className="w-5 h-5 text-yellow-500" />}
                />

                <ScaleSelector 
                  label="Stress Level" 
                  value={todayMood.stress}
                  onChange={(value) => setTodayMood(prev => ({...prev, stress: value}))}
                  icon={<Brain className="w-5 h-5 text-red-500" />}
                />

                <ScaleSelector 
                  label="Sleep Quality" 
                  value={todayMood.sleep}
                  onChange={(value) => setTodayMood(prev => ({...prev, sleep: value}))}
                  icon={<Moon className="w-5 h-5 text-indigo-500" />}
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Any thoughts or notes? (optional)
                  </label>
                  <textarea
                    value={todayMood.note}
                    onChange={(e) => setTodayMood(prev => ({...prev, note: e.target.value}))}
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                    rows="3"
                    placeholder="Share what's on your mind..."
                  />
                  {todayMood.note && (
                    <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">
                        Sentiment: <span className={`font-medium ${
                          analyzeSentiment(todayMood.note) === 'positive' ? 'text-green-600' :
                          analyzeSentiment(todayMood.note) === 'negative' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {analyzeSentiment(todayMood.note)}
                        </span>
                      </p>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleMoodSubmit}
                  disabled={!todayMood.mood || !todayMood.energy || !todayMood.stress || !todayMood.sleep}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-xl transition-colors"
                >
                  Submit Check-in
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Insights View */}
        {currentView === 'insights' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Mood Distribution */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Mood Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={moodDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {moodDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Weekly Summary */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Weekly Summary</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Average Mood', value: (moodEntries.reduce((sum, e) => sum + e.mood, 0) / moodEntries.length).toFixed(1), icon: '😊' },
                    { label: 'Best Day', value: moodEntries.reduce((best, entry) => entry.mood > best.mood ? entry : best).date, icon: '⭐' },
                    { label: 'Energy Trend', value: 'Increasing', icon: '⚡' },
                    { label: 'Stress Level', value: 'Moderate', icon: '🧘' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{item.icon}</span>
                        <span className="font-medium text-gray-700">{item.label}</span>
                      </div>
                      <span className="font-semibold text-gray-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Entries */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border">
              <h3 className="text-lg font-semibold text-gray-800 mb-6">Recent Entries</h3>
              <div className="space-y-4">
                {moodEntries.slice(-5).reverse().map((entry, idx) => (
                  <div key={idx} className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="font-medium text-gray-900">
                            {new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                          </span>
                          {getMoodIcon(entry.mood)}
                        </div>
                        {entry.note && (
                          <p className="text-gray-600 text-sm mb-2">{entry.note}</p>
                        )}
                        <div className="flex space-x-4 text-xs text-gray-500">
                          <span>Energy: {entry.energy}/5</span>
                          <span>Sleep: {entry.sleep}/5</span>
                          <span>Stress: {entry.stress}/5</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WellnessPlatform;
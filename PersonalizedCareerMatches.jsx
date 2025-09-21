import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { getCareerMatches } from '../../../services/aiService';

const PersonalizedCareerMatches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [error, setError] = useState(null);

  // Sample user profile - in real app, this would come from user data
  const userProfile = {
    skills: ['JavaScript', 'React', 'Problem Solving', 'Communication', 'Team Leadership'],
    interests: ['Technology', 'Innovation', 'Teaching', 'Problem Solving'],
    values: ['Growth', 'Impact', 'Creativity', 'Collaboration'],
    experience: 'Software Development',
    education: 'Computer Science'
  };

  useEffect(() => {
    loadCareerMatches();
  }, []);

  const loadCareerMatches = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getCareerMatches(userProfile);
      setMatches(result?.matches || []);
    } catch (err) {
      console.error('Error loading career matches:', err);
      setError('Unable to load career matches. Please try again.');
      // Fallback to sample data
      setMatches([
        {
          title: "Senior Software Engineer",
          industry: "Technology",
          compatibilityScore: 95,
          skillsMatch: 90,
          interestsMatch: 95,
          valuesMatch: 100,
          description: "Lead software development projects and mentor junior developers while building scalable applications.",
          requirements: ["5+ years experience", "React/JavaScript expertise", "Leadership skills", "System design knowledge"],
          averageSalary: "$120,000 - $150,000",
          growthOutlook: "Excellent",
          transferableSkills: ["Problem solving", "Team leadership", "Technical communication"],
          skillGaps: ["System architecture", "DevOps practices"],
          nextSteps: ["Study system design", "Get AWS certification", "Practice technical interviews"]
        },
        {
          title: "Product Manager",
          industry: "Technology",
          compatibilityScore: 88,
          skillsMatch: 75,
          interestsMatch: 90,
          valuesMatch: 95,
          description: "Drive product strategy and work cross-functionally to deliver user-centric solutions.",
          requirements: ["Technical background", "User empathy", "Strategic thinking", "Communication skills"],
          averageSalary: "$100,000 - $140,000",
          growthOutlook: "Very Good",
          transferableSkills: ["Problem solving", "Communication", "Technical knowledge"],
          skillGaps: ["Market research", "Data analysis", "User research"],
          nextSteps: ["Take product management course", "Build side project", "Network with PMs"]
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score) => {
    if (score >= 90) return 'bg-green-100';
    if (score >= 80) return 'bg-blue-100';
    if (score >= 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  if (loading) {
    return (
      <div className="bg-card rounded-xl p-8 border border-border">
        <div className="text-center">
          <Icon name="Loader" size={32} className="animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Analyzing your profile to find perfect career matches...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-card rounded-xl p-8 border border-border">
        <div className="text-center">
          <Icon name="AlertCircle" size={32} className="mx-auto mb-4 text-red-500" />
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={loadCareerMatches} variant="outline">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/10">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Target" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI-Powered Career Matches</h3>
            <p className="text-sm text-muted-foreground">Personalized recommendations based on your unique profile</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {matches?.map((match, index) => (
          <div key={index} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-elevated transition-all duration-200">
            {/* Match Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-xl font-semibold text-foreground">{match?.title}</h4>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {match?.industry}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">{match?.description}</p>
                </div>
                <div className={`text-right px-4 py-2 rounded-lg ${getScoreBg(match?.compatibilityScore)}`}>
                  <div className={`text-2xl font-bold ${getScoreColor(match?.compatibilityScore)}`}>
                    {match?.compatibilityScore}%
                  </div>
                  <div className="text-xs text-muted-foreground">Match</div>
                </div>
              </div>

              {/* Score Breakdown */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(match?.skillsMatch)}`}>
                    {match?.skillsMatch}%
                  </div>
                  <div className="text-xs text-muted-foreground">Skills</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(match?.interestsMatch)}`}>
                    {match?.interestsMatch}%
                  </div>
                  <div className="text-xs text-muted-foreground">Interests</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(match?.valuesMatch)}`}>
                    {match?.valuesMatch}%
                  </div>
                  <div className="text-xs text-muted-foreground">Values</div>
                </div>
              </div>
            </div>

            {/* Match Details */}
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Career Info */}
                <div className="space-y-4">
                  <div>
                    <h5 className="font-medium text-foreground mb-2 flex items-center">
                      <Icon name="DollarSign" size={16} className="mr-2 text-success" />
                      Compensation Range
                    </h5>
                    <p className="text-sm text-muted-foreground">{match?.averageSalary}</p>
                  </div>
                  <div>
                    <h5 className="font-medium text-foreground mb-2 flex items-center">
                      <Icon name="TrendingUp" size={16} className="mr-2 text-primary" />
                      Growth Outlook
                    </h5>
                    <p className="text-sm text-muted-foreground">{match?.growthOutlook}</p>
                  </div>
                </div>

                {/* Requirements */}
                <div>
                  <h5 className="font-medium text-foreground mb-2 flex items-center">
                    <Icon name="CheckCircle" size={16} className="mr-2 text-success" />
                    Key Requirements
                  </h5>
                  <ul className="space-y-1">
                    {match?.requirements?.slice(0, 4)?.map((req, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center">
                        <Icon name="Dot" size={12} className="mr-1" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Skills Analysis */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-foreground mb-3 flex items-center">
                    <Icon name="CheckCircle2" size={16} className="mr-2 text-success" />
                    Your Transferable Skills
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {match?.transferableSkills?.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-success/10 text-success text-xs rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="font-medium text-foreground mb-3 flex items-center">
                    <Icon name="AlertCircle" size={16} className="mr-2 text-warning" />
                    Skills to Develop
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {match?.skillGaps?.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-warning/10 text-warning text-xs rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Steps */}
              <div>
                <h5 className="font-medium text-foreground mb-3 flex items-center">
                  <Icon name="ArrowRight" size={16} className="mr-2 text-primary" />
                  Recommended Next Steps
                </h5>
                <div className="grid gap-2">
                  {match?.nextSteps?.map((step, idx) => (
                    <div key={idx} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-medium mr-3">
                        {idx + 1}
                      </div>
                      <span className="text-sm text-foreground">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                <Link to="/career-pathways-explorer">
                  <Button variant="default" size="sm" iconName="Route">
                    Explore Path
                  </Button>
                </Link>
                <Link to="/skills-development-center">
                  <Button variant="outline" size="sm" iconName="BookOpen">
                    Develop Skills
                  </Button>
                </Link>
                <Button variant="outline" size="sm" iconName="Share">
                  Share Match
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Generate More Matches */}
      <div className="text-center pt-6 border-t border-border">
        <Button onClick={loadCareerMatches} variant="outline" iconName="RefreshCw">
          Generate New Matches
        </Button>
      </div>
    </div>
  );
};

export default PersonalizedCareerMatches;
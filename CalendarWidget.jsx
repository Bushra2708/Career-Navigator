import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CalendarWidget = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month');

  const currentDate = new Date();
  const currentMonth = currentDate?.getMonth();
  const currentYear = currentDate?.getFullYear();

  const upcomingEvents = [
    {
      id: 1,
      title: "Python Certification Exam",
      type: "assessment",
      date: "2025-08-20",
      time: "10:00 AM",
      duration: "2 hours",
      icon: "Award",
      color: "bg-blue-500",
      priority: "high"
    },
    {
      id: 2,
      title: "Networking Event - Tech Meetup",
      type: "networking",
      date: "2025-08-22",
      time: "6:00 PM",
      duration: "3 hours",
      icon: "Users",
      color: "bg-purple-500",
      priority: "medium"
    },
    {
      id: 3,
      title: "Mentor Meeting with Sarah",
      type: "mentoring",
      date: "2025-08-25",
      time: "2:00 PM",
      duration: "1 hour",
      icon: "MessageCircle",
      color: "bg-emerald-500",
      priority: "high"
    },
    {
      id: 4,
      title: "Portfolio Review Deadline",
      type: "deadline",
      date: "2025-08-30",
      time: "11:59 PM",
      duration: "Deadline",
      icon: "Clock",
      color: "bg-red-500",
      priority: "high"
    },
    {
      id: 5,
      title: "Data Science Course Module 5",
      type: "learning",
      date: "2025-09-02",
      time: "9:00 AM",
      duration: "4 hours",
      icon: "BookOpen",
      color: "bg-orange-500",
      priority: "medium"
    }
  ];

  const milestoneCheckins = [
    {
      id: 1,
      title: "Weekly Progress Review",
      description: "Review completed activities and plan next week",
      date: "2025-08-18",
      type: "review"
    },
    {
      id: 2,
      title: "Monthly Goal Assessment",
      description: "Evaluate progress toward monthly objectives",
      date: "2025-08-31",
      type: "assessment"
    },
    {
      id: 3,
      title: "Quarterly Career Check-in",
      description: "Comprehensive review of career development progress",
      date: "2025-09-30",
      type: "major-review"
    }
  ];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0)?.getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1)?.getDay();
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  const isToday = (day) => {
    const today = new Date();
    return day === today?.getDate() && 
           currentMonth === today?.getMonth() && 
           currentYear === today?.getFullYear();
  };

  const hasEvent = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1)?.padStart(2, '0')}-${String(day)?.padStart(2, '0')}`;
    return upcomingEvents?.some(event => event?.date === dateStr);
  };

  const getDaysUntilEvent = (eventDate) => {
    const today = new Date();
    const event = new Date(eventDate);
    const diffTime = event - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days?.push(<div key={`empty-${i}`} className="h-8"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days?.push(
        <div
          key={day}
          className={`h-8 flex items-center justify-center text-sm cursor-pointer rounded transition-colors ${
            isToday(day)
              ? 'bg-blue-500 text-white font-medium'
              : hasEvent(day)
              ? 'bg-blue-100 text-blue-700 font-medium hover:bg-blue-200' :'text-gray-700 hover:bg-gray-100'
          }`}
          onClick={() => setSelectedDate(new Date(currentYear, currentMonth, day))}
        >
          {day}
        </div>
      );
    }

    return days;
  };

  return (
    <div className="bg-white rounded-xl shadow-elegant border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Calendar & Events</h2>
          <p className="text-sm text-gray-600 mt-1">Track your learning schedule and milestones</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'month' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('month')}
          >
            Month
          </Button>
          <Button
            variant={viewMode === 'events' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('events')}
          >
            Events
          </Button>
        </div>
      </div>
      {viewMode === 'month' && (
        <div className="mb-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              {new Date(currentYear, currentMonth)?.toLocaleDateString('en-US', { 
                month: 'long', 
                year: 'numeric' 
              })}
            </h3>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" iconName="ChevronLeft" />
              <Button variant="ghost" size="sm" iconName="ChevronRight" />
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']?.map((day) => (
              <div key={day} className="h-8 flex items-center justify-center text-xs font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {renderCalendar()}
          </div>
        </div>
      )}
      {/* Upcoming Events */}
      <div className="mb-6">
        <h3 className="font-medium text-gray-900 mb-3">Upcoming Events</h3>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {upcomingEvents?.slice(0, 4)?.map((event) => (
            <div 
              key={event?.id} 
              className={`flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border-l-4 ${getPriorityColor(event?.priority)}`}
            >
              <div className={`w-10 h-10 ${event?.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <Icon name={event?.icon} size={18} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900">{event?.title}</h4>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-xs text-gray-600 flex items-center space-x-1">
                    <Icon name="Calendar" size={12} />
                    <span>{formatDate(event?.date)}</span>
                  </span>
                  <span className="text-xs text-gray-600 flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>{formatTime(event?.time)}</span>
                  </span>
                  <span className="text-xs text-gray-600">
                    {event?.duration}
                  </span>
                </div>
                <div className="mt-1">
                  <span className="text-xs text-blue-600 font-medium">
                    {getDaysUntilEvent(event?.date) === 0 
                      ? 'Today' 
                      : getDaysUntilEvent(event?.date) === 1 
                      ? 'Tomorrow' 
                      : `${getDaysUntilEvent(event?.date)} days away`
                    }
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Milestone Check-ins */}
      <div>
        <h3 className="font-medium text-gray-900 mb-3">Milestone Check-ins</h3>
        <div className="space-y-2">
          {milestoneCheckins?.map((milestone) => (
            <div key={milestone?.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-900">{milestone?.title}</h4>
                  <span className="text-xs text-gray-500">{formatDate(milestone?.date)}</span>
                </div>
                <p className="text-xs text-gray-600 mt-1">{milestone?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Quick Add Event */}
      <div className="mt-6 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Plus" size={16} className="text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Add Event</span>
          </div>
          <Button variant="ghost" size="sm" iconName="Calendar" />
        </div>
      </div>
    </div>
  );
};

export default CalendarWidget;
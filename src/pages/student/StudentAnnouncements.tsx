import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { 
  Bell, 
  Calendar,
  Pin,
  Eye,
  Clock
} from 'lucide-react';

const announcements = [
  {
    id: 1,
    title: 'Campus Drive: TCS on December 15th, 2024',
    content: 'TCS will be conducting an on-campus recruitment drive for software engineering positions. Eligible students are requested to register by December 10th.',
    date: '2 hours ago',
    posted: 'Nov 13, 2024',
    category: 'Placement Drive',
    important: true,
    pinned: true,
    details: {
      company: 'Tata Consultancy Services',
      positions: 'Software Engineer, System Engineer',
      eligibility: 'CGPA >= 7.0, No active backlogs',
      deadline: 'December 10, 2024',
      venue: 'Main Auditorium'
    }
  },
  {
    id: 2,
    title: 'Resume Building Workshop - This Friday',
    content: 'Join us for an interactive workshop on crafting the perfect resume. Industry experts will review and provide feedback on your resumes.',
    date: '1 day ago',
    posted: 'Nov 12, 2024',
    category: 'Workshop',
    important: false,
    pinned: true,
    details: {
      date: 'November 15, 2024',
      time: '2:00 PM - 5:00 PM',
      venue: 'Seminar Hall B',
      speaker: 'John Smith, HR Director at Google',
      registration: 'Required'
    }
  },
  {
    id: 3,
    title: 'Updated Placement Guidelines for 2024-25',
    content: 'The placement cell has updated the guidelines for the upcoming placement season. All students are requested to review the new policies.',
    date: '3 days ago',
    posted: 'Nov 10, 2024',
    category: 'Guidelines',
    important: true,
    pinned: false,
  },
  {
    id: 4,
    title: 'Mock Interview Sessions - Registration Open',
    content: 'Registration is now open for mock interview sessions. Practice with industry professionals and get valuable feedback.',
    date: '5 days ago',
    posted: 'Nov 8, 2024',
    category: 'Interview Prep',
    important: false,
    pinned: false,
  },
];

const categories = [
  { name: 'All', count: announcements.length },
  { name: 'Placement Drive', count: 1 },
  { name: 'Workshop', count: 1 },
  { name: 'Job Opening', count: 1 },
  { name: 'Guidelines', count: 1 },
];

export function StudentAnnouncements() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Announcements</h1>
          <p className="text-muted-foreground">
            Stay updated with the latest placement news and events
          </p>
        </div>
        <Button variant="outline">
          <Bell className="mr-2 size-4" />
          Mark All as Read
        </Button>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button key={category.name} variant="outline" size="sm">
            {category.name}
            <Badge variant="secondary" className="ml-2">
              {category.count}
            </Badge>
          </Button>
        ))}
      </div>

      {/* Pinned Announcements */}
      <div className="space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Pin className="size-5 text-blue-600" />
          Pinned Announcements
        </h2>
        {announcements.filter(a => a.pinned).map((announcement) => (
          <Card key={announcement.id} className="border-blue-200 bg-blue-50/50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-blue-100 p-3">
                  <Bell className="size-6 text-blue-600" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <h3 className="text-lg font-semibold">{announcement.title}</h3>
                        {announcement.important && (
                          <Badge variant="destructive">Important</Badge>
                        )}
                        <Badge variant="outline">{announcement.category}</Badge>
                      </div>
                      <p className="text-muted-foreground">{announcement.content}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="mr-2 size-4" />
                      View Details
                    </Button>
                  </div>

                  {announcement.details && (
                    <div className="rounded-lg border bg-white p-4">
                      <div className="grid gap-3 text-sm md:grid-cols-2">
                        {Object.entries(announcement.details).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="font-medium capitalize text-muted-foreground">
                              {key.replace(/([A-Z])/g, ' $1').trim()}:
                            </span>
                            <span className="text-right">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="size-4" />
                      {announcement.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="size-4" />
                      {announcement.posted}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Regular Announcements */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">All Announcements</h2>
        {announcements.filter(a => !a.pinned).map((announcement) => (
          <Card key={announcement.id} className="transition-shadow hover:shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className={`rounded-lg p-3 ${
                  announcement.important 
                    ? 'bg-red-100' 
                    : 'bg-gray-100'
                }`}>
                  <Bell className={`size-6 ${
                    announcement.important 
                      ? 'text-red-600' 
                      : 'text-gray-600'
                  }`} />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <h3 className="font-semibold">{announcement.title}</h3>
                        {announcement.important && (
                          <Badge variant="destructive">Important</Badge>
                        )}
                      </div>
                      <Badge variant="outline">{announcement.category}</Badge>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="mr-2 size-4" />
                      View
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">{announcement.content}</p>

                  {announcement.details && (
                    <div className="mt-3 rounded-lg border bg-gray-50 p-3">
                      <div className="grid gap-2 text-sm md:grid-cols-2">
                        {Object.entries(announcement.details).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="font-medium capitalize text-muted-foreground">
                              {key.replace(/([A-Z])/g, ' $1').trim()}:
                            </span>
                            <span className="text-right">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {announcement.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3" />
                      {announcement.posted}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

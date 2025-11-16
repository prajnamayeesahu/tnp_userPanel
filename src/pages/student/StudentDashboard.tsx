import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  Briefcase, 
  FileText, 
  CheckCircle, 
  Clock, 
  XCircle,
  TrendingUp,
  Award,
  Calendar,
  ArrowRight,
  Bell
} from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { 
    title: 'Active Applications', 
    value: '8', 
    change: '+2 this week',
    icon: FileText,
    color: 'text-blue-600 bg-blue-100'
  },
  { 
    title: 'Jobs Applied', 
    value: '12', 
    change: 'Total applications',
    icon: Briefcase,
    color: 'text-green-600 bg-green-100'
  },
  { 
    title: 'Interviews Scheduled', 
    value: '3', 
    change: 'This month',
    icon: Calendar,
    color: 'text-purple-600 bg-purple-100'
  },
  { 
    title: 'Profile Strength', 
    value: '85%', 
    change: 'Good progress',
    icon: TrendingUp,
    color: 'text-orange-600 bg-orange-100'
  },
];

const recentApplications = [
  {
    id: 1,
    company: 'Google',
    position: 'Software Engineer Intern',
    status: 'Under Review',
    appliedDate: '2 days ago',
    statusColor: 'bg-blue-100 text-blue-700',
    icon: Clock
  },
  {
    id: 2,
    company: 'Microsoft',
    position: 'Product Manager',
    status: 'Interview Scheduled',
    appliedDate: '1 week ago',
    statusColor: 'bg-purple-100 text-purple-700',
    icon: Calendar
  },
  {
    id: 3,
    company: 'Amazon',
    position: 'Full Stack Developer',
    status: 'Shortlisted',
    appliedDate: '3 days ago',
    statusColor: 'bg-green-100 text-green-700',
    icon: CheckCircle
  },
  {
    id: 4,
    company: 'Meta',
    position: 'Frontend Developer',
    status: 'Rejected',
    appliedDate: '2 weeks ago',
    statusColor: 'bg-red-100 text-red-700',
    icon: XCircle
  },
];

const recommendedJobs = [
  {
    id: 1,
    company: 'Apple',
    position: 'iOS Developer',
    location: 'Cupertino, CA',
    type: 'Full-time',
    salary: '$120k - $150k',
    match: 95
  },
  {
    id: 2,
    company: 'Netflix',
    position: 'Backend Engineer',
    location: 'Los Gatos, CA',
    type: 'Full-time',
    salary: '$130k - $160k',
    match: 90
  },
  {
    id: 3,
    company: 'Tesla',
    position: 'Software Engineer',
    location: 'Palo Alto, CA',
    type: 'Full-time',
    salary: '$110k - $140k',
    match: 88
  },
];

const announcements = [
  {
    id: 1,
    title: 'Campus Drive: TCS on December 15th',
    date: '2 hours ago',
    important: true
  },
  {
    id: 2,
    title: 'Resume Workshop This Friday',
    date: '1 day ago',
    important: false
  },
  {
    id: 3,
    title: 'Updated Placement Guidelines',
    date: '3 days ago',
    important: false
  },
];

export function StudentDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      {/* <div className="rounded-lg bg-linear-to-r from-blue-600 to-purple-600 p-6 text-white">
        <h1 className="text-2xl mb-2">Welcome back, John! 👋</h1>
        <p className="text-blue-100">
          You have 3 upcoming interviews and 8 active applications
        </p>
      </div> */}

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <h3 className="mt-2 text-3xl">{stat.value}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
                  </div>
                  <div className={`rounded-lg p-3 ${stat.color}`}>
                    <Icon className="size-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Profile Completion */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Complete Your Profile</CardTitle>
              <CardDescription>
                85% completed - Add your projects to reach 100%
              </CardDescription>
            </div>
            <Award className="size-8 text-yellow-500" />
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={85} className="mb-4" />
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <CheckCircle className="mr-1 size-3" />
              Personal Info
            </Badge>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <CheckCircle className="mr-1 size-3" />
              Education
            </Badge>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <CheckCircle className="mr-1 size-3" />
              Skills
            </Badge>
            <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
              <Clock className="mr-1 size-3" />
              Projects (Add 2 more)
            </Badge>
          </div>
          <Button asChild className="mt-4" size="sm">
            <Link to="/student/profile">
              Complete Profile
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Applications</CardTitle>
              <Button asChild variant="ghost" size="sm">
                <Link to="/student/applications">
                  View All
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentApplications.map((app) => {
                const StatusIcon = app.icon;
                return (
                  <div
                    key={app.id}
                    className="flex items-start gap-4 rounded-lg border p-4 transition-colors hover:bg-gray-50"
                  >
                    <div className="rounded-lg bg-gray-100 p-2">
                      <Briefcase className="size-5 text-gray-600" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-medium">{app.position}</h4>
                          <p className="text-sm text-muted-foreground">{app.company}</p>
                        </div>
                        <Badge className={app.statusColor} variant="outline">
                          <StatusIcon className="mr-1 size-3" />
                          {app.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">Applied {app.appliedDate}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recommended Jobs */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recommended for You</CardTitle>
              <Button asChild variant="ghost" size="sm">
                <Link to="/student/jobs">
                  Browse All
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendedJobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-lg border p-4 transition-colors hover:bg-gray-50"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <div>
                      <h4 className="font-medium">{job.position}</h4>
                      <p className="text-sm text-muted-foreground">{job.company}</p>
                    </div>
                    <Badge className="bg-green-100 text-green-700" variant="outline">
                      {job.match}% Match
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span>📍 {job.location}</span>
                    <span>•</span>
                    <span>💼 {job.type}</span>
                    <span>•</span>
                    <span>💰 {job.salary}</span>
                  </div>
                  <Button asChild className="mt-3 w-full" size="sm">
                    <Link to={`/student/jobs/${job.id}`}>
                      View Details
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Announcements */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Latest Announcements</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to="/student/announcements">
                View All
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="flex items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-gray-50"
              >
                <div className={`rounded-full p-2 ${announcement.important ? 'bg-red-100' : 'bg-blue-100'}`}>
                  <Bell className={`size-4 ${announcement.important ? 'text-red-600' : 'text-blue-600'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-medium">{announcement.title}</h4>
                    {announcement.important && (
                      <Badge variant="destructive" className="text-xs">Important</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{announcement.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

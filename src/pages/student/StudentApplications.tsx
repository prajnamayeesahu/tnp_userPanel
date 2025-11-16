import { useState } from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle,
  Calendar,
  Building2,
  Download,
  Eye,
  MoreVertical
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import { Progress } from '../../components/ui/progress';

const applications = [
  {
    id: 1,
    company: 'Google',
    position: 'Software Engineer Intern',
    status: 'Under Review',
    appliedDate: 'Nov 10, 2024',
    lastUpdate: '2 days ago',
    stage: 'Resume Screening',
    progress: 25,
    timeline: [
      { stage: 'Application Submitted', date: 'Nov 10, 2024', status: 'completed' },
      { stage: 'Resume Screening', date: 'Nov 12, 2024', status: 'current' },
      { stage: 'Technical Round', date: 'Pending', status: 'pending' },
      { stage: 'Final Decision', date: 'Pending', status: 'pending' },
    ]
  },
  {
    id: 2,
    company: 'Microsoft',
    position: 'Product Manager',
    status: 'Interview Scheduled',
    appliedDate: 'Nov 5, 2024',
    lastUpdate: '1 day ago',
    stage: 'First Interview',
    interviewDate: 'Dec 15, 2024 at 10:00 AM',
    progress: 50,
    timeline: [
      { stage: 'Application Submitted', date: 'Nov 5, 2024', status: 'completed' },
      { stage: 'Resume Screening', date: 'Nov 7, 2024', status: 'completed' },
      { stage: 'First Interview', date: 'Dec 15, 2024', status: 'current' },
      { stage: 'Final Decision', date: 'Pending', status: 'pending' },
    ]
  },
  {
    id: 3,
    company: 'Amazon',
    position: 'Full Stack Developer',
    status: 'Shortlisted',
    appliedDate: 'Nov 8, 2024',
    lastUpdate: '3 days ago',
    stage: 'Technical Assessment',
    progress: 75,
    timeline: [
      { stage: 'Application Submitted', date: 'Nov 8, 2024', status: 'completed' },
      { stage: 'Resume Screening', date: 'Nov 9, 2024', status: 'completed' },
      { stage: 'Technical Assessment', date: 'Nov 12, 2024', status: 'completed' },
      { stage: 'Final Interview', date: 'Dec 18, 2024', status: 'current' },
    ]
  },
  {
    id: 4,
    company: 'Meta',
    position: 'Frontend Developer',
    status: 'Rejected',
    appliedDate: 'Oct 25, 2024',
    lastUpdate: '2 weeks ago',
    stage: 'Not Selected',
    progress: 100,
    timeline: [
      { stage: 'Application Submitted', date: 'Oct 25, 2024', status: 'completed' },
      { stage: 'Resume Screening', date: 'Oct 27, 2024', status: 'completed' },
      { stage: 'Technical Round', date: 'Nov 1, 2024', status: 'completed' },
      { stage: 'Not Selected', date: 'Nov 3, 2024', status: 'rejected' },
    ]
  },
  {
    id: 5,
    company: 'Apple',
    position: 'iOS Developer',
    status: 'Offer Received',
    appliedDate: 'Oct 20, 2024',
    lastUpdate: '5 days ago',
    stage: 'Offer Extended',
    offerDeadline: 'Dec 20, 2024',
    progress: 100,
    timeline: [
      { stage: 'Application Submitted', date: 'Oct 20, 2024', status: 'completed' },
      { stage: 'Resume Screening', date: 'Oct 22, 2024', status: 'completed' },
      { stage: 'Technical Rounds', date: 'Oct 28, 2024', status: 'completed' },
      { stage: 'Offer Extended', date: 'Nov 5, 2024', status: 'completed' },
    ]
  },
];

const getStatusConfig = (status: string) => {
  const configs: Record<string, { color: string; icon: any; bgColor: string }> = {
    'Under Review': { color: 'text-blue-700', icon: Clock, bgColor: 'bg-blue-100' },
    'Interview Scheduled': { color: 'text-purple-700', icon: Calendar, bgColor: 'bg-purple-100' },
    'Shortlisted': { color: 'text-green-700', icon: CheckCircle, bgColor: 'bg-green-100' },
    'Rejected': { color: 'text-red-700', icon: XCircle, bgColor: 'bg-red-100' },
    'Offer Received': { color: 'text-emerald-700', icon: CheckCircle, bgColor: 'bg-emerald-100' },
  };
  return configs[status] || configs['Under Review'];
};

export function StudentApplications() {
  const [selectedTab, setSelectedTab] = useState('all');

  const filteredApplications = applications.filter(app => {
    if (selectedTab === 'all') return true;
    if (selectedTab === 'active') return !['Rejected', 'Offer Received'].includes(app.status);
    if (selectedTab === 'pending') return app.status === 'Under Review';
    if (selectedTab === 'interviews') return app.status === 'Interview Scheduled';
    return false;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2">My Applications</h1>
        <p className="text-muted-foreground">
          Track and manage all your job applications
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Applied</p>
                <h3 className="mt-1 text-2xl">{applications.length}</h3>
              </div>
              <FileText className="size-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <h3 className="mt-1 text-2xl">
                  {applications.filter(a => !['Rejected', 'Offer Received'].includes(a.status)).length}
                </h3>
              </div>
              <Clock className="size-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Interviews</p>
                <h3 className="mt-1 text-2xl">
                  {applications.filter(a => a.status === 'Interview Scheduled').length}
                </h3>
              </div>
              <Calendar className="size-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offers</p>
                <h3 className="mt-1 text-2xl">
                  {applications.filter(a => a.status === 'Offer Received').length}
                </h3>
              </div>
              <CheckCircle className="size-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Applications List */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="all">All Applications</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="interviews">Interviews</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="mt-6 space-y-4">
          {filteredApplications.map((app) => {
            const statusConfig = getStatusConfig(app.status);
            const StatusIcon = statusConfig.icon;

            return (
              <Card key={app.id}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="rounded-lg bg-linear-to-br from-blue-100 to-purple-100 p-3">
                          <Building2 className="size-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">{app.position}</h3>
                          <p className="text-muted-foreground">{app.company}</p>
                          <div className="mt-2 flex flex-wrap gap-2 text-sm text-muted-foreground">
                            <span>Applied: {app.appliedDate}</span>
                            <span>•</span>
                            <span>Updated: {app.lastUpdate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${statusConfig.bgColor} ${statusConfig.color}`} variant="outline">
                          <StatusIcon className="mr-1 size-3" />
                          {app.status}
                        </Badge>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="mr-2 size-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="mr-2 size-4" />
                              Download Application
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>

                    {/* Progress */}
                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-medium">Current Stage: {app.stage}</span>
                        <span className="text-muted-foreground">{app.progress}%</span>
                      </div>
                      <Progress value={app.progress} />
                    </div>

                    {/* Timeline */}
                    <div className="flex flex-wrap gap-4">
                      {app.timeline.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className={`flex size-8 items-center justify-center rounded-full ${
                            item.status === 'completed' ? 'bg-green-100' :
                            item.status === 'current' ? 'bg-blue-100' :
                            item.status === 'rejected' ? 'bg-red-100' :
                            'bg-gray-100'
                          }`}>
                            {item.status === 'completed' && <CheckCircle className="size-4 text-green-600" />}
                            {item.status === 'current' && <Clock className="size-4 text-blue-600" />}
                            {item.status === 'rejected' && <XCircle className="size-4 text-red-600" />}
                            {item.status === 'pending' && <span className="text-xs text-gray-500">{index + 1}</span>}
                          </div>
                          <div className="text-sm">
                            <p className="font-medium">{item.stage}</p>
                            <p className="text-xs text-muted-foreground">{item.date}</p>
                          </div>
                          {index < app.timeline.length - 1 && (
                            <div className="h-px w-8 bg-gray-300" />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Special Info */}
                    {app.interviewDate && (
                      <div className="rounded-lg bg-purple-50 p-4">
                        <div className="flex items-center gap-2 text-purple-700">
                          <Calendar className="size-5" />
                          <div>
                            <p className="font-medium">Interview Scheduled</p>
                            <p className="text-sm">{app.interviewDate}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {app.offerDeadline && (
                      <div className="rounded-lg bg-green-50 p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-green-700">
                            <CheckCircle className="size-5" />
                            <div>
                              <p className="font-medium">Offer Received</p>
                              <p className="text-sm">Respond by: {app.offerDeadline}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">Decline</Button>
                            <Button size="sm">Accept Offer</Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {filteredApplications.length === 0 && (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="size-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">No applications found</h3>
                <p className="text-muted-foreground">You haven't applied to any jobs yet</p>
                <Button asChild className="mt-4">
                  <a href="/student/jobs">Browse Jobs</a>
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

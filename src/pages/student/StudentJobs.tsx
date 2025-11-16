import { useState } from 'react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  DollarSign,
  Clock,
  Building2,
  Filter,
  BookmarkPlus,
  CheckCircle,
  ArrowUpRight
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { toast } from 'sonner';
import { Separator } from '../../components/ui/separator';

const jobs = [
  {
    id: 1,
    title: 'Software Engineer - Full Stack',
    company: 'Google',
    location: 'Mountain View, CA',
    type: 'Full-time',
    experience: '0-2 years',
    salary: '$120k - $150k',
    postedDate: '2 days ago',
    deadline: 'Dec 20, 2024',
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
    description: 'We are looking for a talented full-stack developer to join our team...',
    requirements: ['Bachelor\'s in CS or related field', 'Strong problem-solving skills', 'Experience with modern web technologies'],
    benefits: ['Health Insurance', 'Stock Options', 'Flexible Hours', 'Remote Work'],
    applied: false,
    saved: false,
    match: 95
  },
  {
    id: 2,
    title: 'Frontend Developer',
    company: 'Microsoft',
    location: 'Redmond, WA',
    type: 'Full-time',
    experience: 'Entry Level',
    salary: '$110k - $140k',
    postedDate: '1 week ago',
    deadline: 'Dec 25, 2024',
    skills: ['React', 'Vue.js', 'CSS', 'JavaScript'],
    description: 'Join our frontend team to build amazing user experiences...',
    requirements: ['Strong HTML/CSS/JS skills', 'Experience with React or Vue', 'Good communication skills'],
    benefits: ['Health Insurance', '401k Match', 'Learning Budget', 'Gym Membership'],
    applied: true,
    saved: true,
    match: 90
  },
  {
    id: 3,
    title: 'Backend Engineer - Python',
    company: 'Amazon',
    location: 'Seattle, WA',
    type: 'Full-time',
    experience: '0-1 years',
    salary: '$115k - $145k',
    postedDate: '3 days ago',
    deadline: 'Dec 22, 2024',
    skills: ['Python', 'Django', 'PostgreSQL', 'AWS'],
    description: 'Build scalable backend systems for millions of users...',
    requirements: ['Python expertise', 'Database knowledge', 'RESTful API experience'],
    benefits: ['Competitive Salary', 'Stock Options', 'Career Growth', 'Free Lunch'],
    applied: false,
    saved: true,
    match: 88
  },
  {
    id: 4,
    title: 'Data Scientist Intern',
    company: 'Meta',
    location: 'Menlo Park, CA',
    type: 'Internship',
    experience: 'Internship',
    salary: '$8k - $10k/month',
    postedDate: '5 days ago',
    deadline: 'Jan 5, 2025',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
    description: 'Work on cutting-edge ML projects with our data science team...',
    requirements: ['Strong ML fundamentals', 'Python proficiency', 'Statistical knowledge'],
    benefits: ['Mentorship', 'Housing Stipend', 'Free Meals', 'Networking'],
    applied: false,
    saved: false,
    match: 85
  },
  {
    id: 5,
    title: 'Mobile Developer - iOS',
    company: 'Apple',
    location: 'Cupertino, CA',
    type: 'Full-time',
    experience: '0-2 years',
    salary: '$125k - $155k',
    postedDate: '1 day ago',
    deadline: 'Dec 18, 2024',
    skills: ['Swift', 'iOS', 'SwiftUI', 'Xcode'],
    description: 'Create amazing iOS apps for millions of users worldwide...',
    requirements: ['Swift expertise', 'iOS SDK knowledge', 'App Store experience'],
    benefits: ['Premium Health', 'Stock Purchase', 'Product Discounts', 'Wellness Program'],
    applied: false,
    saved: false,
    match: 92
  },
  {
    id: 6,
    title: 'DevOps Engineer',
    company: 'Netflix',
    location: 'Los Gatos, CA',
    type: 'Full-time',
    experience: '1-3 years',
    salary: '$130k - $160k',
    postedDate: '4 days ago',
    deadline: 'Dec 28, 2024',
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
    description: 'Help scale our infrastructure to serve millions of customers...',
    requirements: ['Container experience', 'Cloud platforms', 'Automation mindset'],
    benefits: ['Unlimited PTO', 'Parental Leave', 'Stock Options', 'Learning Budget'],
    applied: false,
    saved: false,
    match: 80
  },
];

export function StudentJobs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedJob, setSelectedJob] = useState<typeof jobs[0] | null>(null);
  const [jobList, setJobList] = useState(jobs);

  const filteredJobs = jobList.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || job.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleApply = (jobId: number) => {
    setJobList(prev => prev.map(job => 
      job.id === jobId ? { ...job, applied: true } : job
    ));
    toast.success('Application submitted successfully!');
  };

  const handleSave = (jobId: number) => {
    setJobList(prev => prev.map(job => 
      job.id === jobId ? { ...job, saved: !job.saved } : job
    ));
    const job = jobList.find(j => j.id === jobId);
    toast.success(job?.saved ? 'Job removed from saved' : 'Job saved successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2">Browse Jobs</h1>
        <p className="text-muted-foreground">
          Find your dream job from {jobs.length} available positions
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by job title or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Full-time">Full-time</SelectItem>
                <SelectItem value="Part-time">Part-time</SelectItem>
                <SelectItem value="Internship">Internship</SelectItem>
                <SelectItem value="Contract">Contract</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Filter className="size-4" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredJobs.length} of {jobs.length} jobs
        </p>
        <Select defaultValue="match">
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="match">Best Match</SelectItem>
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="salary">Highest Salary</SelectItem>
            <SelectItem value="deadline">Deadline</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Jobs Grid */}
      <div className="grid gap-4">
        {filteredJobs.map((job) => (
          <Card key={job.id} className="overflow-hidden transition-shadow hover:shadow-md">
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                {/* Job Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-linear-to-br from-blue-100 to-purple-100 p-3">
                      <Building2 className="size-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="mb-1 flex items-start gap-2">
                        <h3 className="text-lg font-semibold">{job.title}</h3>
                        {job.match >= 90 && (
                          <Badge className="bg-green-100 text-green-700" variant="outline">
                            {job.match}% Match
                          </Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground">{job.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="size-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="size-4" />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="size-4" />
                      {job.salary}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-4" />
                      {job.postedDate}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.slice(0, 4).map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                    {job.skills.length > 4 && (
                      <Badge variant="outline">+{job.skills.length - 4} more</Badge>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Deadline:</span>
                    <span className="font-medium text-red-600">{job.deadline}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 sm:flex-col">
                  {job.applied ? (
                    <Button disabled className="gap-2" variant="outline">
                      <CheckCircle className="size-4" />
                      Applied
                    </Button>
                  ) : (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          className="gap-2"
                          onClick={() => setSelectedJob(job)}
                        >
                          Apply Now
                          <ArrowUpRight className="size-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>{selectedJob?.title}</DialogTitle>
                          <DialogDescription>
                            {selectedJob?.company} • {selectedJob?.location}
                          </DialogDescription>
                        </DialogHeader>
                        
                        {selectedJob && (
                          <div className="space-y-4">
                            <div>
                              <h4 className="mb-2 font-semibold">Job Details</h4>
                              <div className="grid gap-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Type:</span>
                                  <span>{selectedJob.type}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Experience:</span>
                                  <span>{selectedJob.experience}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Salary:</span>
                                  <span>{selectedJob.salary}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Deadline:</span>
                                  <span className="text-red-600">{selectedJob.deadline}</span>
                                </div>
                              </div>
                            </div>

                            <Separator />

                            <div>
                              <h4 className="mb-2 font-semibold">Description</h4>
                              <p className="text-sm text-muted-foreground">{selectedJob.description}</p>
                            </div>

                            <div>
                              <h4 className="mb-2 font-semibold">Requirements</h4>
                              <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                                {selectedJob.requirements.map((req, i) => (
                                  <li key={i}>{req}</li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="mb-2 font-semibold">Skills Required</h4>
                              <div className="flex flex-wrap gap-2">
                                {selectedJob.skills.map((skill) => (
                                  <Badge key={skill} variant="secondary">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="mb-2 font-semibold">Benefits</h4>
                              <div className="flex flex-wrap gap-2">
                                {selectedJob.benefits.map((benefit) => (
                                  <Badge key={benefit} variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                    {benefit}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                              <Button 
                                className="flex-1 gap-2"
                                onClick={() => {
                                  handleApply(selectedJob.id);
                                  setSelectedJob(null);
                                }}
                              >
                                Submit Application
                                <ArrowUpRight className="size-4" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  )}
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleSave(job.id)}
                    className={job.saved ? 'bg-blue-50 text-blue-600' : ''}
                  >
                    <BookmarkPlus className="size-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Briefcase className="size-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No jobs found</h3>
            <p className="text-muted-foreground">Try adjusting your filters</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

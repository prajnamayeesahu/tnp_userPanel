import { useRef, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Textarea } from '../../components/ui/textarea';

import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import {
  Briefcase,
  GraduationCap,
  Award,
  Code,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload
} from 'lucide-react';
import { Separator } from '../../components/ui/separator';
import { toast } from 'sonner';
import { Progress } from '../../components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../../components/ui/alert-dialog';

const studentData = {
  name: 'John Doe',
  rollNumber: 'CS2024001',
  email: 'john.doe@university.edu',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  dateOfBirth: 'Jan 15, 2002',
  cgpa: '8.5',
  branch: 'Computer Science',
  year: '4th Year',
  semester: '8th',
  resumeUrl: '/resume.pdf',
  profileCompletion: 85,
  photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student',
};

const education = [
  {
    degree: 'Bachelor of Technology',
    institution: 'ABC University',
    branch: 'Computer Science',
    startYear: '2020',
    endYear: '2024',
    cgpa: '8.5',
  },
  {
    degree: 'Higher Secondary',
    institution: 'XYZ High School',
    branch: 'Science',
    startYear: '2018',
    endYear: '2020',
    percentage: '92%',
  },
];

const skills = [
  { name: 'React', level: 90 },
  { name: 'Node.js', level: 85 },
  { name: 'TypeScript', level: 80 },
  { name: 'Python', level: 75 },
  { name: 'MongoDB', level: 70 },
  { name: 'AWS', level: 65 },
];

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Built a full-stack e-commerce application using MERN stack with payment integration',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: 'github.com/johndoe/ecommerce',
  },
  {
    id: 2,
    title: 'AI Chatbot',
    description: 'Developed an AI-powered chatbot using natural language processing',
    technologies: ['Python', 'TensorFlow', 'Flask', 'NLP'],
    link: 'github.com/johndoe/chatbot',
  },
];

const certifications = [
  {
    id: 1,
    name: 'AWS Certified Developer',
    issuer: 'Amazon Web Services',
    date: 'Sep 2024',
  },
  {
    id: 2,
    name: 'React Professional',
    issuer: 'Meta',
    date: 'Jul 2024',
  },
];

export function StudentProfile() {
  const [profile, setProfile] = useState(studentData);
  const [isBasicEditing, setIsBasicEditing] = useState(false);
  const [basicDraft, setBasicDraft] = useState(studentData);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const resumeInputRef = useRef<HTMLInputElement | null>(null);
  const [certs, setCerts] = useState(certifications);
  const [eduList, setEduList] = useState(education);
  const [projList, setProjList] = useState(projects);
  const [skillList, setSkillList] = useState(skills.map(s => ({ name: s.name })));
  const [isAcademicEditing, setIsAcademicEditing] = useState(false);
  const [academicDraft, setAcademicDraft] = useState({
    branch: studentData.branch,
    cgpa: studentData.cgpa,
    year: studentData.year,
    semester: studentData.semester,
  });
  const [isCertDialogOpen, setIsCertDialogOpen] = useState(false);
  const [editingCertId, setEditingCertId] = useState<number | null>(null);
  const [certForm, setCertForm] = useState({ name: '', issuer: '', date: '' });
  const [isEduDialogOpen, setIsEduDialogOpen] = useState(false);
  const [editingEduIndex, setEditingEduIndex] = useState<number | null>(null);
  const [eduForm, setEduForm] = useState({
    degree: '',
    institution: '',
    branch: '',
    startYear: '',
    endYear: '',
    cgpa: '',
    percentage: '',
  });
  const [isSkillDialogOpen, setIsSkillDialogOpen] = useState(false);
  const [editingSkillIndex, setEditingSkillIndex] = useState<number | null>(null);
  const [skillForm, setSkillForm] = useState({ name: '' });
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    technologies: [] as string[],
    link: '',
  });
  const [techInput, setTechInput] = useState('');

  const openAddCertification = () => {
    setEditingCertId(null);
    setCertForm({ name: '', issuer: '', date: '' });
    setIsCertDialogOpen(true);
  };

  const openEditCertification = (id: number) => {
    const cert = certs.find(c => c.id === id);
    if (!cert) return;
    setEditingCertId(id);
    setCertForm({ name: cert.name, issuer: cert.issuer, date: cert.date });
    setIsCertDialogOpen(true);
  };

  const closeCertDialog = () => {
    setIsCertDialogOpen(false);
  };

  const saveCertification = () => {
    if (!certForm.name.trim() || !certForm.issuer.trim() || !certForm.date.trim()) {
      return;
    }
    if (editingCertId === null) {
      const nextId = (certs.at(-1)?.id ?? 0) + 1;
      setCerts(prev => [...prev, { id: nextId, ...certForm }]);
    } else {
      setCerts(prev => prev.map(c => (c.id === editingCertId ? { ...c, ...certForm } : c)));
    }
    setIsCertDialogOpen(false);
  };

  const deleteCertification = (id: number) => {
    setCerts(prev => prev.filter(c => c.id !== id));
  };

  const deleteEducation = (index: number) => {
    setEduList(prev => prev.filter((_, i) => i !== index));
  };

  const deleteProject = (id: number) => {
    setProjList(prev => prev.filter(p => p.id !== id));
  };

  const startEditBasic = () => {
    setBasicDraft(profile);
    setIsBasicEditing(true);
  };

  const cancelEditBasic = () => {
    setBasicDraft(profile);
    setIsBasicEditing(false);
  };

  const saveBasic = () => {
    setProfile(basicDraft);
    setIsBasicEditing(false);
    toast.success('Basic information saved');
  };

  const onChangePhoto = (file: File) => {
    const url = URL.createObjectURL(file);
    setBasicDraft(prev => ({ ...prev, photoUrl: url }));
  };

  const onChangeResume = (file: File) => {
    const url = URL.createObjectURL(file);
    setProfile(prev => ({ ...prev, resumeUrl: url }));
    toast.success('Resume replaced');
  };

  const startEditAcademic = () => {
    setAcademicDraft({
      branch: profile.branch,
      cgpa: profile.cgpa,
      year: profile.year,
      semester: profile.semester,
    });
    setIsAcademicEditing(true);
  };

  const cancelEditAcademic = () => {
    setAcademicDraft({
      branch: profile.branch,
      cgpa: profile.cgpa,
      year: profile.year,
      semester: profile.semester,
    });
    setIsAcademicEditing(false);
  };

  const saveAcademic = () => {
    setProfile(prev => ({
      ...prev,
      branch: academicDraft.branch,
      cgpa: academicDraft.cgpa,
      year: academicDraft.year,
      semester: academicDraft.semester,
    }));
    setIsAcademicEditing(false);
    toast.success('Academic information saved');
  };

  const openAddSkill = () => {
    setEditingSkillIndex(null);
    setSkillForm({ name: '' });
    setIsSkillDialogOpen(true);
  };

  const openEditSkill = (index: number) => {
    setEditingSkillIndex(index);
    setSkillForm({ name: skillList[index].name });
    setIsSkillDialogOpen(true);
  };

  const saveSkill = () => {
    if (!skillForm.name.trim()) return;
    if (editingSkillIndex === null) {
      setSkillList(prev => [...prev, { name: skillForm.name.trim() }]);
    } else {
      setSkillList(prev => prev.map((s, i) => (i === editingSkillIndex ? { name: skillForm.name.trim() } : s)));
    }
    setIsSkillDialogOpen(false);
  };

  const deleteSkill = (index: number) => {
    setSkillList(prev => prev.filter((_, i) => i !== index));
  };

  const openAddProject = () => {
    setEditingProjectId(null);
    setProjectForm({ title: '', description: '', technologies: [], link: '' });
    setTechInput('');
    setIsProjectDialogOpen(true);
  };

  const openEditProject = (id: number) => {
    const proj = projList.find(p => p.id === id);
    if (!proj) return;
    setEditingProjectId(id);
    setProjectForm({
      title: proj.title,
      description: proj.description,
      technologies: [...proj.technologies],
      link: proj.link,
    });
    setTechInput('');
    setIsProjectDialogOpen(true);
  };

  const addTechToForm = () => {
    const t = techInput.trim();
    if (!t) return;
    setProjectForm(f => ({ ...f, technologies: [...f.technologies, t] }));
    setTechInput('');
  };

  const removeTechFromForm = (i: number) => {
    setProjectForm(f => ({ ...f, technologies: f.technologies.filter((_, idx) => idx !== i) }));
  };

  const saveProject = () => {
    if (!projectForm.title.trim()) return;
    if (editingProjectId === null) {
      const nextId = (projList.at(-1)?.id ?? 0) + 1;
      setProjList(prev => [...prev, { id: nextId, ...projectForm }]);
    } else {
      setProjList(prev => prev.map(p => (p.id === editingProjectId ? { ...p, ...projectForm } : p)));
    }
    setIsProjectDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl mb-2">My Profile</h1>
        <p className="text-muted-foreground">
          Manage your personal information and preferences
        </p>
      </div>

      {/* Profile Completion */}
      <Card className="border-blue-200 bg-linear-to-r from-blue-50 to-purple-50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="mb-2 font-semibold">Profile Completion</h3>
              <Progress value={studentData.profileCompletion} className="mb-2" />
              <p className="text-sm text-muted-foreground">
                {studentData.profileCompletion}% complete - Add 2 more projects to reach 100%
              </p>
            </div>
            <Award className="size-12 text-yellow-500" />
          </div>
        </CardContent>
      </Card>

      {/* Add / Edit Education Dialog */}
      <Dialog open={isEduDialogOpen} onOpenChange={setIsEduDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingEduIndex === null ? 'Add Education' : 'Edit Education'}</DialogTitle>
            <DialogDescription>
              Fill in the details of your education
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Degree</label>
              <Input
                placeholder="Bachelor of Technology"
                value={eduForm.degree}
                onChange={(e) => setEduForm(v => ({ ...v, degree: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Institution</label>
              <Input
                placeholder="University Name"
                value={eduForm.institution}
                onChange={(e) => setEduForm(v => ({ ...v, institution: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Branch/Stream</label>
              <Input
                placeholder="Computer Science"
                value={eduForm.branch}
                onChange={(e) => setEduForm(v => ({ ...v, branch: e.target.value }))}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Start Year</label>
                <Input
                  placeholder="2020"
                  value={eduForm.startYear}
                  onChange={(e) => setEduForm(v => ({ ...v, startYear: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">End Year</label>
                <Input
                  placeholder="2024"
                  value={eduForm.endYear}
                  onChange={(e) => setEduForm(v => ({ ...v, endYear: e.target.value }))}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">CGPA (optional)</label>
                <Input
                  placeholder="8.5"
                  value={eduForm.cgpa}
                  onChange={(e) => setEduForm(v => ({ ...v, cgpa: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Percentage (optional)</label>
                <Input
                  placeholder="85%"
                  value={eduForm.percentage}
                  onChange={(e) => setEduForm(v => ({ ...v, percentage: e.target.value }))}
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsEduDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={() => {
                const payload: any = {
                  degree: eduForm.degree,
                  institution: eduForm.institution,
                  branch: eduForm.branch,
                  startYear: eduForm.startYear,
                  endYear: eduForm.endYear,
                };
                if (eduForm.cgpa) payload.cgpa = eduForm.cgpa;
                if (eduForm.percentage) payload.percentage = eduForm.percentage;

                if (editingEduIndex === null) {
                  setEduList(prev => [...prev, payload]);
                } else {
                  setEduList(prev => prev.map((e, i) => (i === editingEduIndex ? payload : e)));
                }
                setIsEduDialogOpen(false);
              }}
            >
              {editingEduIndex === null ? 'Add' : 'Save'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Basic Information</CardTitle>
            {isBasicEditing ? (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={cancelEditBasic}>
                  Cancel
                </Button>
                <Button size="sm" onClick={saveBasic}>
                  Save
                </Button>
              </div>
            ) : (
              <Button variant="outline" size="sm" onClick={startEditBasic}>
                <Edit className="mr-2 size-4" />
                Edit
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={isBasicEditing ? basicDraft.photoUrl : profile.photoUrl} />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold">{isBasicEditing ? basicDraft.name : profile.name}</h2>
              <p className="text-muted-foreground">{profile.rollNumber}</p>
              <div className="flex gap-2">
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) onChangePhoto(f);
                  }}
                />
                <Button size="sm" variant="outline" onClick={() => photoInputRef.current?.click()} disabled={!isBasicEditing}>
                  <Upload className="mr-2 size-4" />
                  Change Photo
                </Button>
                <Button size="sm" variant="outline" disabled={!isBasicEditing} onClick={() => setBasicDraft(prev => ({ ...prev, photoUrl: '' }))}>
                  Remove
                </Button>
              </div>
            </div>
          </div>

          <Separator />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name</label>
              <Input value={isBasicEditing ? basicDraft.name : profile.name} readOnly={!isBasicEditing} onChange={(e) => setBasicDraft(prev => ({ ...prev, name: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Roll Number</label>
              <Input value={profile.rollNumber} readOnly />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input value={profile.email} readOnly />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone</label>
              <Input value={isBasicEditing ? basicDraft.phone : profile.phone} readOnly={!isBasicEditing} onChange={(e) => setBasicDraft(prev => ({ ...prev, phone: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Location</label>
              <Input value={isBasicEditing ? basicDraft.location : profile.location} readOnly={!isBasicEditing} onChange={(e) => setBasicDraft(prev => ({ ...prev, location: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Date of Birth</label>
              <Input value={isBasicEditing ? basicDraft.dateOfBirth : profile.dateOfBirth} readOnly={!isBasicEditing} onChange={(e) => setBasicDraft(prev => ({ ...prev, dateOfBirth: e.target.value }))} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Academic Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Academic Information</CardTitle>
            {isAcademicEditing ? (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={cancelEditAcademic}>Cancel</Button>
                <Button size="sm" onClick={saveAcademic}>Save</Button>
              </div>
            ) : (
              <Button variant="outline" size="sm" onClick={startEditAcademic}>
                <Edit className="mr-2 size-4" />
                Edit
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Branch</label>
              <Input
                value={isAcademicEditing ? academicDraft.branch : profile.branch}
                readOnly={!isAcademicEditing}
                onChange={(e) => setAcademicDraft(prev => ({ ...prev, branch: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">CGPA</label>
              <Input
                value={isAcademicEditing ? academicDraft.cgpa : profile.cgpa}
                readOnly={!isAcademicEditing}
                onChange={(e) => setAcademicDraft(prev => ({ ...prev, cgpa: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Current Year</label>
              <Input
                value={isAcademicEditing ? academicDraft.year : profile.year}
                readOnly={!isAcademicEditing}
                onChange={(e) => setAcademicDraft(prev => ({ ...prev, year: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Current Semester</label>
              <Input
                value={isAcademicEditing ? academicDraft.semester : profile.semester}
                readOnly={!isAcademicEditing}
                onChange={(e) => setAcademicDraft(prev => ({ ...prev, semester: e.target.value }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Education */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Education</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setEditingEduIndex(null);
                setEduForm({
                  degree: '',
                  institution: '',
                  branch: '',
                  startYear: '',
                  endYear: '',
                  cgpa: '',
                  percentage: '',
                });
                setIsEduDialogOpen(true);
              }}
            >
              <Plus className="mr-2 size-4" />
              Add Education
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {eduList.map((edu, index) => (
            <div key={index} className="rounded-lg border p-4">
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <div className="rounded-lg bg-blue-100 p-2">
                    <GraduationCap className="size-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground">{edu.institution}</p>
                    <p className="mt-1 text-sm">{edu.branch}</p>
                    <div className="mt-2 flex gap-4 text-sm text-muted-foreground">
                      <span>{edu.startYear} - {edu.endYear}</span>
                      <span>•</span>
                      <span>{edu.cgpa ? `CGPA: ${edu.cgpa}` : `Percentage: ${edu.percentage}`}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setEditingEduIndex(index);
                      setEduForm({
                        degree: edu.degree || '',
                        institution: edu.institution || '',
                        branch: edu.branch || '',
                        startYear: edu.startYear || '',
                        endYear: edu.endYear || '',
                        cgpa: (edu as any).cgpa || '',
                        percentage: (edu as any).percentage || '',
                      });
                      setIsEduDialogOpen(true);
                    }}
                  >
                    <Edit className="size-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete this item.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteEducation(index)}>Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Skills</CardTitle>
            <Button variant="outline" size="sm" onClick={openAddSkill}>
              <Plus className="mr-2 size-4" />
              Add Skill
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="divide-y rounded-md border">
            {skillList.map((skill, index) => (
              <div key={`${skill.name}-${index}`} className="flex items-center justify-between px-4 py-3">
                <span className="font-medium">{skill.name}</span>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" onClick={() => openEditSkill(index)}>
                    <Edit className="size-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete this item.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteSkill(index)}>Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            ))}
            {skillList.length === 0 && (
              <div className="px-4 py-6 text-sm text-muted-foreground">No skills added yet.</div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Add / Edit Skill Dialog */}
      <Dialog open={isSkillDialogOpen} onOpenChange={setIsSkillDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingSkillIndex === null ? 'Add Skill' : 'Edit Skill'}</DialogTitle>
            <DialogDescription>Add a skill. You can edit later.</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <label className="text-sm font-medium">Skill Name</label>
            <Input
              placeholder="React"
              value={skillForm.name}
              onChange={(e) => setSkillForm({ name: e.target.value })}
            />
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsSkillDialogOpen(false)}>Cancel</Button>
            <Button onClick={saveSkill}>{editingSkillIndex === null ? 'Add' : 'Save'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Projects */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Projects</CardTitle>
            <Button variant="outline" size="sm" onClick={openAddProject}>
              <Plus className="mr-2 size-4" />
              Add Project
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {projList.map((project) => (
            <div key={project.id} className="rounded-lg border p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-purple-100 p-2">
                      <Code className="size-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{project.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{project.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <a
                        href={`https://${project.link}`}
                        className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.link}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" onClick={() => openEditProject(project.id)}>
                    <Edit className="size-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="size-4 text-red-600" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete this item.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteProject(project.id)}>Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Certifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Certifications</CardTitle>
            <Button variant="outline" size="sm" onClick={openAddCertification}>
              <Plus className="mr-2 size-4" />
              Add Certification
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {certs.map((cert) => (
            <div key={cert.id} className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex gap-3">
                <div className="rounded-lg bg-green-100 p-2">
                  <Award className="size-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold">{cert.name}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Issued: {cert.date}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => openEditCertification(cert.id)}>
                  <Edit className="size-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="size-4 text-red-600" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete this item.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => deleteCertification(cert.id)}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Add / Edit Certification Dialog */}
      <Dialog open={isCertDialogOpen} onOpenChange={setIsCertDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingCertId === null ? 'Add Certification' : 'Edit Certification'}</DialogTitle>
            <DialogDescription>
              {editingCertId === null
                ? 'Add your professional certifications'
                : 'Update your certification details'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Certification Name</label>
              <Input
                placeholder="e.g., AWS Certified Developer"
                value={certForm.name}
                onChange={(e) => setCertForm(v => ({ ...v, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Issuing Organization</label>
              <Input
                placeholder="e.g., Amazon Web Services"
                value={certForm.issuer}
                onChange={(e) => setCertForm(v => ({ ...v, issuer: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Issue Date</label>
              <Input
                placeholder="e.g., Sep 2024"
                value={certForm.date}
                onChange={(e) => setCertForm(v => ({ ...v, date: e.target.value }))}
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={closeCertDialog}>Cancel</Button>
            <Button onClick={saveCertification}>{editingCertId === null ? 'Add' : 'Save'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add / Edit Project Dialog */}
      <Dialog open={isProjectDialogOpen} onOpenChange={setIsProjectDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingProjectId === null ? 'Add Project' : 'Edit Project'}</DialogTitle>
            <DialogDescription>Showcase your project work</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Project Title</label>
              <Input
                placeholder="E-Commerce Platform"
                value={projectForm.title}
                onChange={(e) => setProjectForm(f => ({ ...f, title: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea
                placeholder="Describe your project..."
                value={projectForm.description}
                onChange={(e) => setProjectForm(f => ({ ...f, description: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Technologies</label>
              <div className="flex gap-2">
                <Input
                  placeholder="Add technology"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                />
                <Button type="button" onClick={addTechToForm}>Add</Button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {projectForm.technologies.map((tech, i) => (
                  <Badge key={`${tech}-${i}`} variant="secondary" className="flex items-center gap-1">
                    {tech}
                    <button
                      type="button"
                      className="ml-1 text-muted-foreground hover:text-foreground"
                      onClick={() => removeTechFromForm(i)}
                      aria-label={`Remove ${tech}`}
                    >
                      ×
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Project Link</label>
              <Input
                placeholder="github.com/username/project"
                value={projectForm.link}
                onChange={(e) => setProjectForm(f => ({ ...f, link: e.target.value }))}
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsProjectDialogOpen(false)}>Cancel</Button>
            <Button onClick={saveProject}>{editingProjectId === null ? 'Add' : 'Save'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Resume */}
      <Card>
        <CardHeader>
          <CardTitle>Resume</CardTitle>
          <CardDescription>
            Upload your resume for job applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-100 p-3">
                <Briefcase className="size-6 text-red-600" />
              </div>
              <div>
                <p className="font-medium">Current Resume</p>
                <p className="text-sm text-muted-foreground">{profile.resumeUrl ? 'Available' : 'Not uploaded'}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <a href={profile.resumeUrl || undefined} download className="inline-flex">
                <Button variant="outline" size="sm" disabled={!profile.resumeUrl}>
                  <Download className="mr-2 size-4" />
                  Download
                </Button>
              </a>
              <input
                ref={resumeInputRef}
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onChangeResume(f);
                }}
              />
              <Button variant="outline" size="sm" onClick={() => resumeInputRef.current?.click()}>
                <Upload className="mr-2 size-4" />
                Replace
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => {
          // Reset all lists and profile from localStorage if present
          const saved = localStorage.getItem('student-profile');
          if (saved) {
            const parsed = JSON.parse(saved);
            setProfile(parsed.profile ?? profile);
            setEduList(parsed.eduList ?? eduList);
            setProjList(parsed.projList ?? projList);
            setCerts(parsed.certs ?? certs);
            setSkillList(parsed.skillList ?? skillList);
            toast.message('Reverted to last saved');
          }
        }}>Cancel</Button>
        <Button onClick={() => {
          const payload = { profile, eduList, projList, certs, skillList };
          localStorage.setItem('student-profile', JSON.stringify(payload));
          toast.success('All changes saved');
        }}>Save Changes</Button>
      </div>
    </div>
  );
}

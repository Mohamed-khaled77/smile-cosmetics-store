import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

// استدعاء المكونات اللازمة
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, PlusCircle, ShieldAlert, Pencil } from 'lucide-react';

// قائمة بأنواع الأقسام المتاحة
const availableComponents = [
  { value: 'hero', label: 'Hero Section' },
  { value: 'featured_products', label: 'Featured Products' },
];

function ManageHomepage() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // States لإضافة قسم
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newSectionType, setNewSectionType] = useState('');
  const [newSectionContent, setNewSectionContent] = useState({});

  // States لتعديل قسم
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [sectionToEdit, setSectionToEdit] = useState(null);
  const [editContent, setEditContent] = useState({});

  // States لحذف قسم
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [sectionToDelete, setSectionToDelete] = useState(null);

  // --- دوال جلب البيانات ---
  const fetchSections = () => {
    setLoading(true);
    axios.get('http://localhost/dental_api/get_all_homepage_sections.php', { withCredentials: true })
      .then(res => setSections(res.data))
      .catch(err => toast.error('Failed to load sections.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSections();
  }, []);

  // --- دوال الإضافة ---
  const handleAddContentChange = (e) => {
    const { name, value } = e.target;
    setNewSectionContent(prev => ({ ...prev, [name]: value }));
  };

  const handleAddSection = async (e) => {
    e.preventDefault();
    if (!newSectionType) {
      toast.error("Please select a component type.");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = { component_type: newSectionType, content: newSectionContent, section_order: sections.length + 1 };
      await axios.post('http://localhost/dental_api/add_homepage_section.php', payload, { withCredentials: true });
      toast.success('Section added successfully!');
      setIsAddDialogOpen(false);
      setNewSectionType('');
      setNewSectionContent({});
      fetchSections();
    } catch (err) {
      toast.error('Failed to add section.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- دوال التعديل ---
  const handleEditClick = (section) => {
    setSectionToEdit(section);
    setEditContent(section.content);
    setIsEditDialogOpen(true);
  };

  const handleEditContentChange = (e) => {
    const { name, value } = e.target;
    setEditContent(prev => ({ ...prev, [name]: value }));
  };

const handleUpdateSection = async (e) => {
    e.preventDefault();
    if (!sectionToEdit) return;
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('id', sectionToEdit.id);
      // --- ✅ التصحيح هنا: تأكد من تحويل المحتوى إلى نص JSON ---
      formData.append('content', JSON.stringify(editContent));

      await axios.post('http://localhost/dental_api/update_homepage_section.php', formData, { withCredentials: true });
      toast.success('Section updated successfully!');
      setIsEditDialogOpen(false);
      fetchSections();
    } catch (err) {
      toast.error('Failed to update section.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- دوال الحذف ---
  const handleDeleteClick = (section) => {
    setSectionToDelete(section);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!sectionToDelete) return;
    const formData = new FormData();
    formData.append('id', sectionToDelete.id);
    axios.post('http://localhost/dental_api/delete_homepage_section.php', formData, { withCredentials: true })
      .then(() => {
        setSections(prev => prev.filter(s => s.id !== sectionToDelete.id));
        toast.success('Section deleted successfully.');
      })
      .catch(() => toast.error('Failed to delete section.'))
      .finally(() => {
        setIsDeleteDialogOpen(false);
        setSectionToDelete(null);
      });
  };

  if (loading) return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;

  return (
    <>
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Homepage Manager</CardTitle>
              <CardDescription>Manage your homepage sections here.</CardDescription>
            </div>
            <DialogTrigger asChild>
              <Button><PlusCircle className="mr-2 h-4 w-4" /> Add Section</Button>
            </DialogTrigger>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sections.map(section => (
                <div key={section.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="font-semibold capitalize">{section.component_type.replace('_', ' ')}</p>
                    <p className="text-sm text-muted-foreground">Order: {section.section_order}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEditClick(section)}><Pencil className="mr-2 h-4 w-4" /> Edit</Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteClick(section)}>Delete</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* --- نافذة إضافة قسم جديد --- */}
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader><DialogTitle>Add New Section</DialogTitle><DialogDescription>Choose a type and fill in the content.</DialogDescription></DialogHeader>
          <form onSubmit={handleAddSection} className="space-y-4 py-4">
            <div className="grid gap-2"><Label>Component Type</Label><Select onValueChange={setNewSectionType} value={newSectionType}><SelectTrigger><SelectValue placeholder="Select a type" /></SelectTrigger><SelectContent>{availableComponents.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}</SelectContent></Select></div>
            {newSectionType === 'hero' && (<><div className="grid gap-2"><Label>Title</Label><Input name="title" onChange={handleAddContentChange} /></div><div className="grid gap-2"><Label>Subtitle</Label><Input name="subtitle" onChange={handleAddContentChange} /></div><div className="grid gap-2"><Label>Image URL</Label><Input name="image_url" onChange={handleAddContentChange} /></div></>)}
            {newSectionType === 'featured_products' && (<><div className="grid gap-2"><Label>Title</Label><Input name="title" onChange={handleAddContentChange} /></div><div className="grid gap-2"><Label>Subtitle</Label><Input name="subtitle" onChange={handleAddContentChange} /></div></>)}
            <DialogFooter><Button type="submit" disabled={isSubmitting}>{isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save Section</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* --- نافذة تعديل القسم --- */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent><DialogHeader><DialogTitle>Edit Section</DialogTitle><DialogDescription>Update the content for this section.</DialogDescription></DialogHeader>
          <form onSubmit={handleUpdateSection} className="space-y-4 py-4">
            {sectionToEdit?.component_type === 'hero' && (<><div className="grid gap-2"><Label>Title</Label><Input name="title" value={editContent.title || ''} onChange={handleEditContentChange} /></div><div className="grid gap-2"><Label>Subtitle</Label><Input name="subtitle" value={editContent.subtitle || ''} onChange={handleEditContentChange} /></div><div className="grid gap-2"><Label>Image URL</Label><Input name="image_url" value={editContent.image_url || ''} onChange={handleEditContentChange} /></div></>)}
            {sectionToEdit?.component_type === 'featured_products' && (<><div className="grid gap-2"><Label>Title</Label><Input name="title" value={editContent.title || ''} onChange={handleEditContentChange} /></div><div className="grid gap-2"><Label>Subtitle</Label><Input name="subtitle" value={editContent.subtitle || ''} onChange={handleEditContentChange} /></div></>)}
            <DialogFooter><Button type="submit" disabled={isSubmitting}>{isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Save Changes</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* --- نافذة تأكيد الحذف --- */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle className="sr-only">Delete Confirmation</AlertDialogTitle><AlertDialogDescription className="text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100"><ShieldAlert className="h-6 w-6 text-red-600" /></div><h3 className="mt-4 text-lg font-semibold">Are you sure?</h3><p className="mt-2 text-sm text-muted-foreground">This will permanently delete the section.</p></AlertDialogDescription></AlertDialogHeader><AlertDialogFooter className="grid grid-cols-2 gap-2"><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={confirmDelete}>Yes, delete section</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default ManageHomepage;
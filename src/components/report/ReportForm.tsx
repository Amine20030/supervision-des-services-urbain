'use client'
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createReport } from '@/services/api';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import Map from '@/components/map/Map';
import { AlertTriangle, Lightbulb, Recycle, Droplets, MapPin, Camera, CheckCircle2, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { Category, Location } from '@/types';

const formSchema = z.object({
  category: z.string().min(1, 'Please select a category'),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
    address: z.string()
  }).refine((data) => data.lat !== 0 && data.lng !== 0, 'Please select a location'),
  title: z.string().min(5, 'Title must be at least 5 characters').max(100),
  description: z.string().min(5, 'Please provide more details').max(500),
  imageUrl: z.string().optional()
});

export default function ReportForm() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const locale = useLocale();
  const queryClient = useQueryClient();
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: '',
      location: { lat: 0, lng: 0, address: 'Selected on map' },
      title: '',
      description: '',
      imageUrl: ''
    }
  });

  const category = form.watch('category');
  const location = form.watch('location');

  // Try to use geolocation when on map step
  useEffect(() => {
    if (step === 2 && location.lat === 0) {
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition((pos) => {
          form.setValue('location.lat', pos.coords.latitude);
          form.setValue('location.lng', pos.coords.longitude);
        });
      }
    }
  }, [step, location.lat, form]);

  const mutation = useMutation({
    mutationFn: createReport,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      setStep(5); // Success step
    }
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    mutation.mutate({
      title: values.title,
      description: values.description,
      category: values.category as Category,
      location: values.location,
      userId: 'USR-TEMP',
      imageUrl: previewImage || 'https://images.unsplash.com/photo-1623945533140-1a739d48b111?w=800&q=80' // default placeholder
    });
  };

  const categories = [
    { id: 'road', name: 'Roads & Potholes', icon: AlertTriangle, color: 'text-orange-500 bg-orange-100' },
    { id: 'light', name: 'Street Lighting', icon: Lightbulb, color: 'text-yellow-500 bg-yellow-100' },
    { id: 'waste', name: 'Waste & Garbage', icon: Recycle, color: 'text-green-500 bg-green-100' },
    { id: 'water', name: 'Water Leaks', icon: Droplets, color: 'text-blue-500 bg-blue-100' },
  ];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  if (step === 5) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center px-4">
        <CheckCircle2 className="w-24 h-24 text-green-500 mb-6" />
        <h2 className="text-3xl font-bold mb-2">Report Submitted!</h2>
        <p className="text-muted-foreground mb-8 text-lg max-w-md">
          Thank you. Your issue has been successfully reported to the authorities.
        </p>
        <button 
          onClick={() => router.push(`/${locale}`)}
          className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold shadow-lg w-full max-w-xs"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] md:h-[calc(100vh-4rem)] max-w-2xl mx-auto w-full bg-background relative z-10">
      <div className="px-4 py-4 border-b bg-card z-20">
        <div className="flex items-center justify-between mb-2">
          {step > 1 && step < 5 ? (
            <button onClick={() => setStep(step - 1)} className="p-1 -ml-1 text-muted-foreground">
              <ChevronLeft className="w-6 h-6" />
            </button>
          ) : <div className="w-8" />}
          <h2 className="font-bold text-lg">Step {step} of 4</h2>
          <div className="w-8" />
        </div>
        <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
          <div className="bg-primary h-full transition-all duration-300" style={{ width: `${(step / 4) * 100}%` }} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-right-4">
            <h3 className="text-2xl font-bold mb-6">What is the issue?</h3>
            <div className="grid grid-cols-2 gap-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    form.setValue('category', cat.id);
                    setStep(2);
                  }}
                  className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all
                    ${category === cat.id ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/30'}
                  `}
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 ${cat.color}`}>
                    <cat.icon className="w-8 h-8" />
                  </div>
                  <span className="font-semibold text-center">{cat.name}</span>
                </button>
              ))}
            </div>
            {form.formState.errors.category && <span className="text-destructive text-sm mt-4 block text-center">{form.formState.errors.category.message}</span>}
          </div>
        )}

        {step === 2 && (
          <div className="h-full flex flex-col animate-in fade-in slide-in-from-right-4">
            <h3 className="text-2xl font-bold mb-2">Where is it?</h3>
            <p className="text-muted-foreground mb-4">Tap on the map to place the pin</p>
            <div className="flex-1 min-h-[300px] border-2 border-muted rounded-2xl overflow-hidden mb-4 relative z-0">
              <Map 
                center={location.lat !== 0 ? [location.lat, location.lng] : undefined}
                selectedLocation={location.lat !== 0 ? [location.lat, location.lng] : null}
                onLocationSelect={(lat, lng) => {
                  form.setValue('location.lat', lat);
                  form.setValue('location.lng', lng);
                }}
              />
            </div>
            <button 
              disabled={location.lat === 0}
              onClick={() => setStep(3)}
              className="bg-primary text-primary-foreground disabled:opacity-50 px-8 py-4 rounded-full font-bold shadow-lg w-full flex items-center justify-center"
            >
              Continue <ChevronRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-4">
            <h3 className="text-2xl font-bold mb-6">Add details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Photo (Optional)</label>
                <div className="border-2 border-dashed border-muted-foreground/30 rounded-2xl h-40 flex flex-col items-center justify-center cursor-pointer relative overflow-hidden bg-muted/30 hover:bg-muted/50 transition">
                  {previewImage ? (
                    <img src={previewImage} alt="Preview" className="object-cover w-full h-full" />
                  ) : (
                    <>
                      <Camera className="w-10 h-10 text-muted-foreground mb-2" />
                      <span className="text-sm text-muted-foreground font-medium">Tap to take a photo</span>
                    </>
                  )}
                  <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleImageChange} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Title</label>
                <input 
                  {...form.register('title')} 
                  className="w-full p-3 bg-secondary border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                  placeholder="E.g. Large pothole on the right lane"
                />
                {form.formState.errors.title && <span className="text-destructive text-sm mt-1">{form.formState.errors.title.message}</span>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Description</label>
                <textarea 
                  {...form.register('description')} 
                  className="w-full p-3 bg-secondary border border-border rounded-xl min-h-[120px] focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                  placeholder="Provide more context to help authorities locate and fix the issue faster..."
                />
                {form.formState.errors.description && <span className="text-destructive text-sm mt-1">{form.formState.errors.description.message}</span>}
              </div>
            </div>

            <button 
              onClick={() => {
                form.trigger(['title', 'description']).then((isValid) => {
                  if (isValid) setStep(4);
                });
              }}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold shadow-lg w-full mt-8 flex items-center justify-center"
            >
              Review Details <ChevronRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="animate-in fade-in slide-in-from-right-4">
            <h3 className="text-2xl font-bold mb-6">Review & Submit</h3>
            <div className="bg-card border rounded-2xl p-4 shadow-sm mb-6 space-y-4">
              {previewImage && (
                <div className="w-full h-40 rounded-xl overflow-hidden bg-muted">
                  <img src={previewImage} alt="Preview" className="object-cover w-full h-full" />
                </div>
              )}
              
              <div>
                <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Category</div>
                <div className="font-medium capitalize">{category}</div>
              </div>
              
              <div>
                <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Location</div>
                <div className="flex items-center text-sm font-medium">
                  <MapPin className="w-4 h-4 mr-1 text-primary" />
                  {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                </div>
              </div>

              <div>
                <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Title</div>
                <div className="font-medium">{form.watch('title')}</div>
              </div>

              <div>
                <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Description</div>
                <div className="text-sm text-foreground/80">{form.watch('description')}</div>
              </div>
            </div>

            <button 
              disabled={mutation.isPending}
              onClick={form.handleSubmit(onSubmit)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-bold shadow-lg w-full flex items-center justify-center transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {mutation.isPending ? (
                <><Loader2 className="mr-2 w-5 h-5 animate-spin"/> Submitting...</>
              ) : 'Submit Report'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

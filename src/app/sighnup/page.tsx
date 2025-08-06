
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Facebook, Twitter, Linkedin } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

export default function SignupPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const router = useRouter();
    const { toast } = useToast();

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            // After creating the user, update their profile with the name
            if (userCredential.user) {
                await updateProfile(userCredential.user, {
                    displayName: `${firstName} ${lastName}`
                });
            }
            toast({
                title: "Account created!",
                description: "You have been successfully signed up.",
            });
            router.push('/dashboard');
        } catch (error: any) {
             toast({
                title: "Error",
                description: error.message,
                variant: "destructive",
            });
        }
    };

    return (
        <div className="bg-background">
            <main className="container mx-auto px-4 py-12 flex justify-center items-center min-h-[calc(100vh-160px)]">
                <Card className="w-full max-w-4xl">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="p-8">
                            <CardHeader>
                                <CardTitle>Create an account</CardTitle>
                                <CardDescription>Enter your details below to create your account</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form className="space-y-4" onSubmit={handleSignUp}>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="first-name">First name</Label>
                                            <Input id="first-name" placeholder="John" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="last-name">Last name</Label>
                                            <Input id="last-name" placeholder="Doe" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" type="email" placeholder="m@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="password">Password</Label>
                                        <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="terms" required/>
                                        <label
                                            htmlFor="terms"
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                        >
                                           I agree to the <Link href="#" className="text-primary hover:underline">terms and conditions</Link>
                                        </label>
                                    </div>
                                    <Button type="submit" className="w-full">Create account</Button>
                                    
                                    <Separator className="my-6" />

                                    <div className="space-y-4">
                                        <div className="relative">
                                            <div className="absolute inset-0 flex items-center">
                                                <span className="w-full border-t" />
                                            </div>
                                            <div className="relative flex justify-center text-xs uppercase">
                                                <span className="bg-background px-2 text-muted-foreground">
                                                Or continue with
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <Button variant="outline" className="w-full">
                                            Sign up with Google
                                        </Button>
                                        <div className="flex justify-center gap-4">
                                            <Button variant="outline" size="icon">
                                                <Facebook className="h-4 w-4" />
                                            </Button>
                                             <Button variant="outline" size="icon">
                                                <Twitter className="h-4 w-4" />
                                            </Button>
                                             <Button variant="outline" size="icon">
                                                <Linkedin className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                     <div className="mt-4 text-center text-sm">
                                        Already have an account?{' '}
                                        <Link href="/login" className="underline">
                                            Log in
                                        </Link>
                                    </div>
                                </form>
                            </CardContent>
                        </div>
                        <div className="hidden md:block bg-muted p-8">
                             <Image src="/image/interior/7.jpg" alt="Sign up illustration" width={600} height={800} className="w-full h-full object-cover rounded-lg" data-ai-hint="shopping online" />
                        </div>
                    </div>
                </Card>
            </main>
        </div>
    );
}


"use client";

import Image from "next/image";
import {
  Bell,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
  Users,
  Wallet,
} from "lucide-react";
import Link from 'next/link';

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PostCard } from "@/components/post-card";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/firebase";


const creatorAvatar1 = PlaceHolderImages.find(
  (img) => img.id === "creator-avatar-1"
);
const creatorAvatar2 = PlaceHolderImages.find(
  (img) => img.id === "creator-avatar-2"
);
const creatorAvatar3 = PlaceHolderImages.find(
  (img) => img.id === "creator-avatar-3"
);

const postImage1 = PlaceHolderImages.find((img) => img.id === "post-image-1");
const postImage2 = PlaceHolderImages.find((img) => img.id === "post-image-2");
const postImage3 = PlaceHolderImages.find((img) => img.id === "post-image-3");

const posts = [
  {
    id: 1,
    creator: {
      name: "Evelyn Reed",
      username: "@evelyn",
      avatarUrl: creatorAvatar1?.imageUrl ?? "",
      avatarHint: creatorAvatar1?.imageHint,
    },
    content: "Golden hour vibes. ✨",
    imageUrl: postImage1?.imageUrl,
    imageHint: postImage1?.imageHint,
    imageWidth: 600,
    imageHeight: 800,
    likes: 1203,
    comments: 89,
    isNsfw: true,
    timestamp: "2 hours ago",
  },
  {
    id: 2,
    creator: {
      name: "Alex Thorne",
      username: "@thorne",
      avatarUrl: creatorAvatar2?.imageUrl ?? "",
      avatarHint: creatorAvatar2?.imageHint,
    },
    content: "New cosplay set just dropped. Who's your favorite character?",
    imageUrl: postImage3?.imageUrl,
    imageHint: postImage3?.imageHint,
    imageWidth: 600,
    imageHeight: 750,
    likes: 3450,
    comments: 230,
    isNsfw: false,
    timestamp: "8 hours ago",
  },
  {
    id: 3,
    creator: {
      name: "Mystique",
      username: "@mystique",
      avatarUrl: creatorAvatar3?.imageUrl ?? "",
      avatarHint: creatorAvatar3?.imageHint,
    },
    content: "Morning workout done. Feeling powerful.",
    imageUrl: postImage2?.imageUrl,
    imageHint: postImage2?.imageHint,
    imageWidth: 600,
    imageHeight: 700,
    likes: 876,
    comments: 54,
    isNsfw: true,
    timestamp: "1 day ago",
  },
];

const suggestedCreators = [
  { name: "LunaRae", username: "@lunar", avatar: creatorAvatar3 },
  { name: "Jax", username: "@jaxfit", avatar: creatorAvatar2 },
];

export default function Home() {
  const { user } = useAuth();
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 p-4 md:p-6">
      <main className="md:col-span-2 lg:col-span-3 space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Avatar>
              <AvatarImage src={user?.photoURL || creatorAvatar1?.imageUrl} data-ai-hint={creatorAvatar1?.imageHint}/>
              <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Button variant="ghost" className="w-full justify-start text-muted-foreground">What's on your mind?</Button>
            </div>
            <Button className="bg-primary/90 hover:bg-primary text-primary-foreground">Post</Button>
          </CardHeader>
        </Card>
        
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </main>

      <aside className="hidden md:block lg:col-span-1 space-y-6">
        {user ? (
          <Card className="overflow-hidden">
            <CardHeader className="p-0">
               <div className="relative h-24 bg-accent">
                 {/* Banner can go here */}
               </div>
            </CardHeader>
            <CardContent className="pt-8 text-center relative">
              <Avatar className="w-24 h-24 absolute -top-12 left-1/2 -translate-x-1/2 border-4 border-card">
                <AvatarImage src={user.photoURL || creatorAvatar1?.imageUrl} data-ai-hint={creatorAvatar1?.imageHint} />
                <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold font-headline mt-4">{user.displayName || "Anonymous"}</h2>
              <p className="text-muted-foreground text-sm">{user.email}</p>
              <div className="flex justify-around mt-4 text-sm">
                  <div className="text-center">
                      <p className="font-bold">1.2K</p>
                      <p className="text-muted-foreground">Following</p>
                  </div>
                  <div className="text-center">
                      <p className="font-bold">4.8K</p>
                      <p className="text-muted-foreground">Followers</p>
                  </div>
              </div>
            </CardContent>
            <CardFooter>
              <Link href="/profile" className="w-full">
                <Button variant="outline" className="w-full">View Profile</Button>
              </Link>
            </CardFooter>
          </Card>
        ) : (
           <Card>
              <CardHeader>
                <CardTitle className="text-lg font-headline">Welcome to Privé</CardTitle>
                <CardDescription>
                  Sign in to see your personalized feed and connect with creators.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/login" className="w-full">
                  <Button className="w-full bg-primary/90 hover:bg-primary">Login</Button>
                </Link>
              </CardContent>
           </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-headline">Suggested for You</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {suggestedCreators.map((creator) => (
              <div key={creator.username} className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={creator.avatar?.imageUrl} data-ai-hint={creator.avatar?.imageHint} />
                  <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold">{creator.name}</p>
                  <p className="text-sm text-muted-foreground">{creator.username}</p>
                </div>
                <Button variant="outline" size="sm">Follow</Button>
              </div>
            ))}
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="text-lg font-headline">Trends</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
                <p className="font-semibold">#GoldenHour</p>
                <p className="text-muted-foreground">1.2M Posts</p>
                <Separator className="my-2"/>
                <p className="font-semibold">#CosplayCommunity</p>
                <p className="text-muted-foreground">800K Posts</p>
                <Separator className="my-2"/>
                <p className="font-semibold">#FitnessGains</p>
                <p className="text-muted-foreground">540K Posts</p>
            </CardContent>
        </Card>
      </aside>
    </div>
  );
}

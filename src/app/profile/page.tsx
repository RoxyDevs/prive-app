import Image from "next/image";
import {
  Link,
  Heart,
  Image as ImageIcon,
  Lock,
  Clapperboard,
  Gift,
  MoreVertical,
} from "lucide-react";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PostCard } from "@/components/post-card";


const creatorAvatar = PlaceHolderImages.find(
  (img) => img.id === "creator-avatar-1"
);
const profileBanner = PlaceHolderImages.find(
  (img) => img.id === "profile-banner"
);
const postImage1 = PlaceHolderImages.find((img) => img.id === "post-image-1");

const samplePost = {
  id: 1,
  creator: {
    name: "Jessica Doe",
    username: "@jessica_doe",
    avatarUrl: creatorAvatar?.imageUrl ?? "",
    avatarHint: creatorAvatar?.imageHint,
  },
  content: "Just a lazy Sunday.",
  imageUrl: postImage1?.imageUrl,
  imageHint: postImage1?.imageHint,
  imageWidth: 600,
  imageHeight: 800,
  likes: 500,
  comments: 42,
  isNsfw: false,
  timestamp: "4 hours ago",
};


export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-0 rounded-none md:rounded-lg">
        <div className="relative">
          <Image
            src={profileBanner?.imageUrl ?? ""}
            alt="Profile banner"
            width={1200}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={profileBanner?.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
        </div>
        <CardContent className="relative -mt-16 p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar className="w-32 h-32 border-4 border-card ring-2 ring-primary">
              <AvatarImage
                src={creatorAvatar?.imageUrl}
                data-ai-hint={creatorAvatar?.imageHint}
              />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex-1 pt-4 md:pt-16">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold font-headline">Jessica Doe</h1>
                <div className="flex items-center gap-2">
                    <Button size="sm" className="bg-primary/90 hover:bg-primary text-primary-foreground">Subscribe - $9.99</Button>
                    <Button size="sm" variant="outline">Message</Button>
                    <Button size="icon" variant="ghost"><MoreVertical /></Button>
                </div>
              </div>
              <p className="text-muted-foreground">@jessica_doe</p>
              <p className="mt-2 text-sm max-w-prose">
                Artist & Dreamer ✨ | Creating my own little world, one picture at a time. All content is 18+.
              </p>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <a href="#" className="flex items-center gap-1 hover:text-primary"><Link size={14}/>jessica.com</a>
                <a href="#" className="flex items-center gap-1 hover:text-primary"><Gift size={14}/>Amazon Wishlist</a>
              </div>
            </div>
          </div>
          <div className="flex justify-start md:justify-end gap-6 mt-6 border-t border-border pt-4">
            <div className="text-center">
                <p className="font-bold text-lg">1.2K</p>
                <p className="text-muted-foreground text-sm">Posts</p>
            </div>
            <div className="text-center">
                <p className="font-bold text-lg">1.1M</p>
                <p className="text-muted-foreground text-sm">Likes</p>
            </div>
             <div className="text-center">
                <p className="font-bold text-lg">250.3K</p>
                <p className="text-muted-foreground text-sm">Subscribers</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="px-4 md:px-6">
        <Tabs defaultValue="posts" className="w-full">
            <TabsList>
                <TabsTrigger value="posts"><ImageIcon className="mr-2 h-4 w-4"/> Posts</TabsTrigger>
                <TabsTrigger value="media"><Clapperboard className="mr-2 h-4 w-4"/> Media</TabsTrigger>
                <TabsTrigger value="likes"><Heart className="mr-2 h-4 w-4"/> Likes</TabsTrigger>
                <TabsTrigger value="exclusive" className="text-primary"><Lock className="mr-2 h-4 w-4"/> Exclusive</TabsTrigger>
            </TabsList>
            <TabsContent value="posts" className="mt-6">
                 <div className="max-w-xl mx-auto space-y-6">
                    <PostCard post={samplePost}/>
                    <p className="text-center text-muted-foreground">More content coming soon...</p>
                 </div>
            </TabsContent>
             <TabsContent value="media" className="mt-6 text-center text-muted-foreground">
                <p>Media gallery is under construction.</p>
            </TabsContent>
            <TabsContent value="likes" className="mt-6 text-center text-muted-foreground">
                <p>Liked posts will appear here.</p>
            </TabsContent>
            <TabsContent value="exclusive" className="mt-6 text-center text-muted-foreground">
                <p>Exclusive content for subscribers.</p>
            </TabsContent>
        </Tabs>
      </div>

    </div>
  );
}

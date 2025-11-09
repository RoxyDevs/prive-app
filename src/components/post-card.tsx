"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, MessageCircle, MoreHorizontal, Send, Eye } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type Creator = {
  name: string;
  username: string;
  avatarUrl: string;
  avatarHint?: string;
};

type Post = {
  id: number;
  creator: Creator;
  content: string;
  imageUrl?: string;
  imageHint?: string;
  imageWidth?: number;
  imageHeight?: number;
  likes: number;
  comments: number;
  isNsfw: boolean;
  timestamp: string;
};

export function PostCard({ post }: { post: Post }) {
  const [showNsfw, setShowNsfw] = useState(!post.isNsfw);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar>
          <AvatarImage
            src={post.creator.avatarUrl}
            data-ai-hint={post.creator.avatarHint}
          />
          <AvatarFallback>{post.creator.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{post.creator.name}</p>
          <p className="text-sm text-muted-foreground">
            {post.creator.username} · {post.timestamp}
          </p>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal />
        </Button>
      </CardHeader>
      <CardContent>
        <p className="mb-4">{post.content}</p>
        {post.imageUrl && (
          <div className="relative rounded-lg overflow-hidden">
            <Image
              src={post.imageUrl}
              alt="Post content"
              width={post.imageWidth || 600}
              height={post.imageHeight || 800}
              className="w-full h-auto object-cover"
              data-ai-hint={post.imageHint}
              priority
            />
            {!showNsfw && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-2xl text-white p-4">
                <Eye className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold">Sensitive Content</h3>
                <p className="text-sm text-center mb-4">
                  This content is marked as explicit.
                </p>
                <Button
                  onClick={() => setShowNsfw(true)}
                  className="bg-primary/90 hover:bg-primary text-primary-foreground"
                >
                  Show Content
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="flex gap-4 text-muted-foreground">
          <Button variant="ghost" size="icon" className="flex gap-2 items-center">
            <Heart /> <span>{post.likes}</span>
          </Button>
          <Button variant="ghost" size="icon" className="flex gap-2 items-center">
            <MessageCircle /> <span>{post.comments}</span>
          </Button>
          <Button variant="ghost" size="icon">
            <Send />
          </Button>
        </div>
        <Button variant="ghost" className="text-primary hover:text-primary">
          Tip
        </Button>
      </CardFooter>
    </Card>
  );
}

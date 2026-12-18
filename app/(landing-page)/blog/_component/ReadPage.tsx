"use client"

import React, { useEffect, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { 
  CalendarDays,
  ChevronLeft,
  Clock3,
  Eye,
  ArrowRight,
} from 'lucide-react'
import { BlogContent, BlogSingleApiResponse } from '@/lib/type/blog'
import { blogPosts } from '@/lib/data/blogData'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import LoadingSplash from "@/components/splash_screen/loading-splash";
import NewsLetterSection from '../../_component/NewsLetter-section'

const ReadBlog = () => {
  const params = useParams()
  const router = useRouter()
  const slug = params?.slug as string
  
  const [blog, setBlog] = useState<BlogContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [allPosts, setAllPosts] = useState<BlogContent[]>([])

  const handleScroll = useCallback(() => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight
    const progress = (window.scrollY / totalHeight) * 100
    setScrollProgress(progress)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  useEffect(() => {
    let mounted = true

    const fetchAllPosts = async () => {
      try {
        const response = await fetch('/api/blog', {
          cache: 'no-store',
        })
        const payload = await response.json()
        if (mounted && payload?.success && Array.isArray(payload.data)) {
          setAllPosts(payload.data)
        }
      } catch (err) {
        console.error('[Blog List Fetch Error]', err)
      }
    }

    fetchAllPosts()
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (!slug) return

    let mounted = true

    const fetchBlogPost = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(`/api/blog/${encodeURIComponent(slug)}`, {
          cache: 'no-store',
        })
        const payload = await response.json() as BlogSingleApiResponse
        const remotePost = payload?.success ? payload.data : undefined

        console.log( remotePost, 'response blog')

        if (!mounted) return

        if (!response.ok || !remotePost) {
          setBlog(null)
          setError(response.status === 404 ? 'Blog post not found' : payload?.error ?? 'Unable to load blog post')
          return
        }

        const fallback = blogPosts.find((post) => post.slug === remotePost.slug)
        setBlog({
          id: remotePost.id,
          title: remotePost.title,
          slug: remotePost.slug,
          content: remotePost.content ?? fallback?.content ?? '',
          excerpt: remotePost.excerpt ?? fallback?.excerpt ?? '',
          coverImage: remotePost.coverImage ?? fallback?.coverImage ?? fallback?.featuredImage ?? '/video/thumbnail.png',
          featuredImage: fallback?.featuredImage ?? remotePost.coverImage ?? remotePost.featuredImage,
          allowComments: fallback?.allowComments ?? true,
          commentsCount: fallback?.commentsCount ?? 0,
          comments: fallback?.comments ?? [],
          author: {
            name: remotePost.author?.fullName ?? remotePost.author?.name ?? fallback?.author.name ?? 'Xonnect Team',
            avatar: remotePost.author?.avatar ?? fallback?.author.avatar ?? '',
            bio: remotePost.author?.bio ?? fallback?.author.bio,
          },
          publishedAt: remotePost.publishedAt ?? fallback?.publishedAt ?? new Date().toISOString(),
          readTime: fallback?.readTime ?? '5 min',
          views: fallback?.views ?? 0,
          viewCount: remotePost.viewCount ?? fallback?.viewCount ?? fallback?.views ?? 0,
          likes: fallback?.likes ?? 0,
          category: fallback?.category,
          tags: fallback?.tags ?? [],
        })
      } catch (fetchError) {
        console.error('[Blog Detail Fetch Error]', fetchError)
        if (mounted) {
          setBlog(null)
          setError('Unable to load blog post')
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchBlogPost()

    return () => {
      mounted = false
    }
  }, [slug])



  const hasOtherPosts = allPosts.some((post) => post.slug !== slug)
 
  if (loading) return <LoadingSplash />

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="relative w-24 h-24 mx-auto mb-4">
            <div className="absolute inset-0 bg-red-500/20 rounded-full animate-pulse" />
            <div className="relative flex items-center justify-center h-full">
               <span className="text-5xl">⚠️</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Post Not Found</h2>
          <p className="text-muted-foreground">
            {error || "We couldn't find the blog post you're looking for. It might have been moved or deleted."}
          </p>
          <Button 
            variant="outline" 
            onClick={() => router.push('/blog')}
            className="rounded-full px-8 bg-transparent hover:bg-accent hover:text-accent-foreground border-border"
          >
            Back
          </Button>
        </div>
      </div>
    )
  }

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return dateStr
    }
  }

  return (
    <div className="min-h-screen bg-background mt-16 text-foreground selection:bg-primary/20 pb-20">
      {/* Navigation Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-muted/50 z-[100]">
        <div 
          className="h-full bg-destructive transition-all duration-150 ease-out" 
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <main className="mx-auto max-w-6xl px-6 pt-3">
        <Link
          href="/blog"
          className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back
        </Link>

        <header className="mx-auto mt-8 max-w-3xl text-center">
          <h1 className="text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl">
            {blog.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Avatar className="h-7 w-7">
                <AvatarImage src={blog.author.avatar} alt={blog.author.name} />
                <AvatarFallback className="bg-muted text-foreground text-[10px] font-bold">
                  {blog.author.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="text-left">
                <p className="font-semibold text-foreground">{blog.author.name}</p>
                {/* <p className="flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />
                  {formatDate(blog.publishedAt)}
                </p> */}
              </div>
            </div>

            <div className="flex items-center gap-2 border-l border-border pl-4">
              {/* <Eye className="h-3.5 w-3.5" /> */}
              <div>
                <p className="font-semibold text-foreground">
                  {(blog.viewCount ?? blog.views ?? 0).toLocaleString()}
                </p>
                <p>Views</p>
              </div>
            </div>

            <div className="flex items-center gap-2 border-l border-border pl-4">
              {/* <Clock3 className="h-3.5 w-3.5" /> */}
              <div>
                <p className="font-semibold text-foreground">{blog.readTime}</p>
                <p>Read Time</p>
              </div>
            </div>
          </div>
        </header>

        <div className="relative mx-auto mt-8 aspect-[3/2] w-full max-w-[850px] overflow-hidden rounded-xl border border-border bg-muted">
          <Image
            src={blog.coverImage ?? blog.featuredImage ?? '/video/thumbnail.png'}
            alt={blog.title}
            fill
            priority
            sizes="(max-width: 600px) 100vw, 550px"
            className="object-cover"
          />
        </div>

        <article className="prose mx-auto mt-6 w-full max-w-[850px] text-foreground">
          <div
            className="prose prose-sm max-w-none
              prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:text-foreground
              prose-h1:text-xl prose-h2:mt-8 prose-h2:text-xl prose-h2:mb-3
              prose-h3:mt-6 prose-h3:text-lg prose-h3:mb-2
              prose-p:text-foreground prose-p:text-[13px] prose-p:leading-[1.4] prose-p:mb-4
              prose-ul:list-none prose-ul:pl-0 prose-ul:space-y-2 prose-ul:mb-4
              prose-li:text-foreground prose-li:leading-relaxed prose-li:flex prose-li:gap-2 prose-li:items-start
              prose-li:before:content-[''] prose-li:before:block prose-li:before:w-1.5 prose-li:before:h-1.5 prose-li:before:rounded-full prose-li:before:bg-destructive prose-li:before:mt-2 prose-li:before:flex-shrink-0
              prose-blockquote:border-l-4 prose-blockquote:border-destructive prose-blockquote:pl-6 prose-blockquote:py-4 prose-blockquote:bg-muted/50 prose-blockquote:rounded-r-lg prose-blockquote:my-6
              prose-blockquote:italic prose-blockquote:text-muted-foreground prose-blockquote:text-sm
              prose-img:rounded-xl prose-img:my-6
              prose-a:text-destructive prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </article>


      </main>
      <NewsLetterSection variant="article" />
      {blog.author.bio && (
        <section className="mx-auto mt-4 flex max-w-4xl flex-col items-center gap-6 rounded-xl border border-border bg-card p-6 sm:flex-row sm:p-8">
          <Avatar className="h-20 w-20 shrink-0 ring-4 ring-background">
            <AvatarImage src={blog.author.avatar} alt={blog.author.name} />
            <AvatarFallback className="text-xl font-black">
              {blog.author.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2 text-center sm:text-left">
            <h2 className="text-xl font-bold text-foreground">
              Written by {blog.author.name}
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {blog.author.bio}
            </p>
          </div>
        </section>
      )}
      {hasOtherPosts && (
        <footer className=" mt-24">
           <div className="max-w-6xl mx-auto px-6">
              <div className="flex items-end justify-between mb-16">
                 <div className="space-y-2">
                    <h2 className="text-3xl font-black tracking-tighter text-foreground uppercase">Read more</h2>
                    <div className="h-1.5 w-12 rounded-full bg-destructive" />
                 </div>
                 <Link href="/blog" className="font-bold text-foreground text-sm uppercase tracking-widest flex items-center gap-2 hover:mr-2 transition-all group">
                    EXPLORE <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </Link>
              </div>
               
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="group space-y-4 rounded-[2rem] border border-border hover:border-red-600/50 hover:shadow-lg hover:shadow-red-600/5">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-muted">
                      <div className="absolute inset-0 animate-pulse bg-muted" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                      <div className="h-6 w-full animate-pulse rounded bg-muted" />
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </footer>
      )}
    </div>
  )
}

export default ReadBlog




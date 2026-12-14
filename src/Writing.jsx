import { useState } from 'react'
import { Link, useParams } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react'
import { articles } from './articles/index.jsx'
import './writing.css'

export { articles }

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'Asia/Singapore',
})

function PostDate({ article }) {
  return <time dateTime={article.publishedAt}>{dateFormat.format(new Date(article.publishedAt))}</time>
}

function ArticleList({ posts, compact = false }) {
  const Title = compact ? 'h3' : 'h2'
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link to="/writing/$slug" params={{ slug: post.slug }} className="post-row">
            <div className="post-info">
              <span>{post.category}</span>
              <PostDate article={post} />
            </div>
            <div className="post-preview">
              <Title>{post.title}</Title>
              {!compact && <p>{post.excerpt}</p>}
            </div>
            <span className="post-length">{post.readMinutes} min read</span>
            <ArrowRight aria-hidden="true" size={22} strokeWidth={1.8} />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function LatestWriting() {
  return (
    <section className="wrap" id="writing" aria-labelledby="writing-heading">
      <h2 id="writing-heading">
        <svg aria-hidden="true" viewBox="0 0 18 18" fill="currentColor">
          <path fillRule="evenodd" d="M2 0h11v1h1v1h1v1h1v1h1v13h-1v1H2v-1H1V1h1zM3 2v14h12V6h-4V2zM5 5h4v2H5zm0 4h8v2H5zm0 4h6v1H5z" />
        </svg>
        Latest writing
      </h2>
      <Link to="/writing" className="post-nav">All writing <ArrowRight size={17} aria-hidden="true" /></Link>
      <ArticleList posts={articles.slice(0, 3)} compact />
    </section>
  )
}

export function WritingPage() {
  const [query, setQuery] = useState('')
  const search = query.trim().toLowerCase()
  const posts = articles.filter(({ title, excerpt, category }) =>
    [title, excerpt, category].join(' ').toLowerCase().includes(search)
  )
  return (
    <div className="wrap page writing-page">
      <div className="page-heading">
        <h1>Writing</h1>
        <p>Notes on building software, working with AI agents and running models on my Mac.</p>
      </div>
      <div className="post-library">
        <div className="post-toolbar">
          <span role="status">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</span>
          <div className="post-search">
            <Search size={17} aria-hidden="true" />
            <input type="search" aria-label="Search articles" placeholder="Search articles" value={query} onChange={event => setQuery(event.target.value)} />
            {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={16} /></button>}
          </div>
        </div>
        {posts.length > 0
          ? <ArticleList posts={posts} />
          : <p className="post-empty">No matches. Try “AI”, “terminal” or “hackathon”.</p>}
      </div>
    </div>
  )
}

export function ArticlePage() {
  const { slug } = useParams({ strict: false })
  const index = articles.findIndex(post => post.slug === slug)
  const post = articles[index]
  if (!post) {
    return (
      <div className="wrap page">
        <div className="page-heading"><h1>Article not found</h1></div>
        <Link to="/writing" className="post-nav"><ArrowLeft size={17} aria-hidden="true" />All writing</Link>
      </div>
    )
  }

  const next = articles[(index + 1) % articles.length]
  return (
    <article className="wrap page reading-page">
      <Link to="/writing" className="post-nav"><ArrowLeft size={17} aria-hidden="true" />All writing</Link>
      <div className="page-heading">
        <div className="post-info">
          <span>{post.category}</span>
          <PostDate article={post} />
          {post.readMinutes} min read
        </div>
        <h1>{post.title}</h1>
      </div>
      <div className="post-body">
        {post.body}
      </div>
      <Link to="/writing/$slug" params={{ slug: next.slug }} className="next-post">
        <span>Read next <ArrowRight aria-hidden="true" size={17} /></span>{next.title}
      </Link>
    </article>
  )
}

"use client"

import { useState } from "react"

const TECH: Record<string, { icon: string; url: string }> = {
  "Next.js": { icon: "Next.js.png", url: "https://nextjs.org/" },
  FastAPI: { icon: "FastAPI.png", url: "https://fastapi.tiangolo.com/" },
  Flask: { icon: "Flask.png", url: "https://flask.palletsprojects.com/" },
  "Scikit-learn": { icon: "scikit-learn.png", url: "https://scikit-learn.org/" },
  Python: { icon: "Python.png", url: "https://www.python.org/" },
  TensorFlow: { icon: "TensorFlow.png", url: "https://www.tensorflow.org/" },
  PyTorch: { icon: "PyTorch.png", url: "https://pytorch.org/" },
  React: { icon: "React.png", url: "https://react.dev/" },
  TypeScript: { icon: "TypeScript.png", url: "https://www.typescriptlang.org/" },
  Docker: { icon: "Docker.png", url: "https://www.docker.com/" },
  AWS: { icon: "AWS.png", url: "https://aws.amazon.com/" },
  Azure: { icon: "Azure.png", url: "https://azure.microsoft.com/" },
  HuggingFace: { icon: "Hugging Face.png", url: "https://huggingface.co/" },
  Transformers: { icon: "Hugging Face.png", url: "https://huggingface.co/docs/transformers" },
  Git: { icon: "Git.png", url: "https://git-scm.com/" },
  LangChain: { icon: "langchain.png", url: "https://www.langchain.com/" },
  Pandas: { icon: "Pandas.png", url: "https://pandas.pydata.org/" },
  NumPy: { icon: "NumPy.png", url: "https://numpy.org/" },
  Jupyter: { icon: "Jupyter.png", url: "https://jupyter.org/" },
}

interface TechBadgeProps {
  name: string
  className?: string
}

/** Small linked badge with the technology's icon (falls back to text only). */
const TechBadge = ({ name, className = "" }: TechBadgeProps) => {
  const [hasError, setHasError] = useState(false)
  const entry = TECH[name]
  const linkUrl = entry?.url || `https://www.google.com/search?q=${encodeURIComponent(name)}`

  return (
    <a
      href={linkUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={`Learn more about ${name}`}
      className={`inline-flex items-center gap-1.5 rounded-md border border-md-outline/20 bg-md-surface-variant/10 px-2.5 py-1 transition-colors hover:border-md-outline/40 hover:bg-md-surface-variant/30 ${className}`}
    >
      {entry && !hasError && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/images/tech-stack/${entry.icon}`}
          alt=""
          className="h-3.5 w-3.5 object-contain"
          loading="lazy"
          onError={() => setHasError(true)}
        />
      )}
      <span className="text-xs text-md-on-surface-variant">{name}</span>
    </a>
  )
}

export default TechBadge

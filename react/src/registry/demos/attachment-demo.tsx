"use client"

import * as React from "react"

import { DemoStage } from "@/components/docs/demo-controls"
import { Attachment, type TAttachmentVariant } from "@/components/composed/chat"

export default function AttachmentDemo(): React.ReactElement {
  const variant: TAttachmentVariant = "preview"
  const remove = () => {}
  return (
    <DemoStage canvasClassName="flex min-h-24 w-full flex-wrap items-start justify-center gap-4 p-6">
      <Attachment
        kind="document"
        variant={variant}
        title="Iliad annotations.pdf"
        meta="PDF · 2.4 MB · 12 pages"
        onRemove={remove}
        onAction={() => {}}
        previewText={
          "Iliad · Book 1\n\nAnnotation notes\n¶12 — Compare the paragraph boundary with the source edition.\n¶17 — Check the speaker attribution and lemma links."
        }
      />
      <Attachment
        kind="image"
        variant={variant}
        title="Chat attachments.png"
        meta="PNG · component reference"
        src={`${import.meta.env.BASE_URL}images/chat-attachments-dark.png`}
        onRemove={remove}
      />
      <Attachment
        kind="media"
        variant={variant}
        title="walker-run-demo.mp4"
        meta="MP4 · 0:42 · 18.6 MB"
        duration="0:42"
        onRemove={remove}
      />
      <Attachment
        kind="media"
        variant="preview"
        audio
        title="voice-note.m4a"
        meta="0:42 · voice-note.m4a"
      />
      <Attachment
        kind="text-selection"
        variant={variant}
        title="Iliad · Book 1, §12"
        meta="Corpus selection · 42 words"
        quote="“…the will of Zeus was accomplished, from the time when first they parted in strife, Atreus’ son and godlike Achilles.”"
        onRemove={remove}
      />
      <Attachment
        kind="chat-reply"
        variant={variant}
        title="Replying to Recipient"
        meta="Can you check whether ¶12…"
        author="Recipient"
        time="10 min ago"
        body="Can you check whether ¶12 keeps the RC003 boundary? The walker looks like it split it."
        onRemove={remove}
      />
      <Attachment
        kind="username-handle"
        variant={variant}
        title="@emmanuel"
        meta="Emmanuel De Freitas · Admin"
        initials="ED"
        onRemove={remove}
      />
      <Attachment
        kind="url-link"
        variant={variant}
        title="Exegia UI — Chat UI canvas"
        meta="Link · fetching preview"
        domain="sketch.com"
        description="Chat UI atoms, components and blocks for the Corpora assistant panel."
        onRemove={remove}
      />
    </DemoStage>
  )
}

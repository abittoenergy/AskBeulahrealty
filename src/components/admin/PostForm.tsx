import { ActionForm, Field, SubmitButton } from "@/components/ui/form";
import { savePostAction } from "@/app/admin/content-actions";

export type PostFormValues = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  status: "draft" | "published";
};

export function PostForm({ post }: { post?: PostFormValues }) {
  return (
    <ActionForm action={savePostAction}>
      {post && <input type="hidden" name="id" value={post.id} />}
      <Field name="title" label="Title" required defaultValue={post?.title} maxLength={160} />
      <Field
        name="excerpt"
        label="Short summary"
        as="textarea"
        rows={2}
        defaultValue={post?.excerpt}
        maxLength={300}
        hint="Shown on the blog list and in Google results."
      />
      <Field
        name="content"
        label="Article"
        as="textarea"
        rows={18}
        required
        defaultValue={post?.content}
        hint={"Separate paragraphs with a blank line. Use \"## Heading\" for headings, \"- item\" for bullet lists, **bold** for emphasis and [text](https://link) for links."}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          name="coverImage"
          label="Cover image link"
          type="url"
          defaultValue={post?.coverImage}
          placeholder="https://…"
          hint="A full link to an image. Leave empty for no image."
        />
        <Field name="author" label="Author" defaultValue={post?.author} maxLength={80} hint="Defaults to your name." />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          name="slug"
          label="Web address"
          defaultValue={post?.slug}
          placeholder="made-from-the-title"
          hint="The end of the link, e.g. /blog/how-to-buy-land. Leave empty to create it from the title."
        />
        <Field
          name="status"
          label="Status"
          as="select"
          defaultValue={post?.status ?? "draft"}
          options={[
            { value: "draft", label: "Draft (hidden)" },
            { value: "published", label: "Published (live)" },
          ]}
        />
      </div>
      <SubmitButton pendingLabel="Saving…">{post ? "Save post" : "Create post"}</SubmitButton>
    </ActionForm>
  );
}

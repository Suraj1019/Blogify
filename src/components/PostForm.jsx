import { useFormik } from "formik";
import * as Yup from "yup";
import MediaUpload from "./MediaUpload";

const toList = (text) => [
  ...new Set(
    text
      .split(",")
      .map((item) => item.trim().replace(/^#+/, ""))
      .filter(Boolean),
  ),
];

const getInitialValues = (post) => ({
  title: post?.title ?? "",
  content: post?.content ?? "",
  categories: post?.categories?.join(", ") ?? "",
  tags: post?.tags?.join(", ") ?? "",
  media: post?.media ?? [],
});

const listSchema = (singular, plural) =>
  Yup.string()
    .test(
      "has-item",
      `Enter at least one ${singular}`,
      (value) => toList(value ?? "").length > 0,
    )
    .test("item-length", `${plural} should be min 2 characters long`, (value) =>
      toList(value ?? "").every((item) => item.length >= 2),
    );

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Title is required")
    .min(15, "Title should be min 15 characters long")
    .max(150, "Title cannot exceed 150 characters"),
  content: Yup.string()
    .trim()
    .required("Content is required")
    .min(150, "Title should be min 150 characters long"),
  categories: listSchema("category", "Categories"),
  tags: listSchema("tag", "Tags"),
});

function PostForm({ heading, post, onSubmit }) {
  const formik = useFormik({
    initialValues: getInitialValues(post),
    validationSchema,
    onSubmit: (values) =>
      onSubmit({
        title: values.title.trim(),
        content: values.content.trim(),
        publishDate: post?.publishDate || new Date().toISOString(),
        categories: toList(values.categories),
        tags: toList(values.tags),
        media: values.media,
      }),
  });

  const isDisabled = !validationSchema.isValidSync(formik.values);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 md:px-0">
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          {heading}
        </h1>
        <form
          className="mt-8 space-y-4"
          onSubmit={formik.handleSubmit}
          noValidate
        >
          <div>
            <label htmlFor="title" className="mb-2 block text-sm text-gray-600">
              Title
            </label>
            <input
              id="title"
              type="text"
              placeholder="Enter post title"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
              {...formik.getFieldProps("title")}
            />
            {formik.touched.title && formik.errors.title && (
              <p id="title-error" className="mt-1 text-xs text-red-600">
                {formik.errors.title}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="content"
              className="mb-2 block text-sm text-gray-600"
            >
              Content
            </label>
            <textarea
              id="content"
              rows={6}
              placeholder="Enter post content"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
              {...formik.getFieldProps("content")}
            />
            {formik.touched.content && formik.errors.content && (
              <p id="content-error" className="mt-1 text-xs text-red-600">
                {formik.errors.content}
              </p>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="categories"
                className="mb-2 block text-sm text-gray-600"
              >
                Category
              </label>
              <input
                id="categories"
                type="text"
                placeholder="Enter categories (comma separated)"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
                {...formik.getFieldProps("categories")}
              />
              {formik.touched.categories && formik.errors.categories && (
                <p id="categories-error" className="mt-1 text-xs text-red-600">
                  {formik.errors.categories}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="tags"
                className="mb-2 block text-sm text-gray-600"
              >
                Tags
              </label>
              <input
                id="tags"
                type="text"
                placeholder="Enter tags (comma separated)"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400"
                {...formik.getFieldProps("tags")}
              />
              {formik.touched.tags && formik.errors.tags && (
                <p id="tags-error" className="mt-1 text-xs text-red-600">
                  {formik.errors.tags}
                </p>
              )}
            </div>
          </div>
          <MediaUpload
            media={formik.values.media}
            onChange={(media) => formik.setFieldValue("media", media)}
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isDisabled}
              className="cursor-pointer rounded-lg bg-black px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Preview Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PostForm;

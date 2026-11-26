"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteArticleAction } from "@/app/actions/articles";
import { useRouter } from "next/navigation";

export default function DeleteArticleButton({ id, title }: { id: string; title: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!window.confirm(`کیا آپ واقعی تحریر «${title}» کو حذف کرنا چاہتے ہیں؟`)) {
      return;
    }
    setLoading(true);
    try {
      await deleteArticleAction(id);
      router.refresh();
    } catch {
      alert("حذف کرنے کے دوران خرابی پیش آئی۔");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="p-2 rounded-lg bg-red-900/30 hover:bg-red-600 hover:text-white text-red-300 transition-colors disabled:opacity-50"
      title="حذف کریں"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}

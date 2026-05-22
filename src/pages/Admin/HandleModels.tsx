import { useState, type FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hook";
import { addModel, removeModel } from "../../store/modelsSlice";
import type { Complectation } from "../../store/types";
import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi";

const emptyComplectation = (): Complectation => ({
  name: "",
  title: "",
  price: "",
});

function HandleModels() {
  const models = useAppSelector((s) => s.models.items);
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    image: "",
    slug: "",
    complectations: [emptyComplectation()],
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.slug.trim()) return;

    dispatch(
      addModel({
        name: formData.name.trim(),
        price: formData.price.trim(),
        image: formData.image.trim(),
        slug: formData.slug.trim().toLowerCase().replace(/\s+/g, "-"),
        complectations: formData.complectations.filter((c) => c.name.trim()),
      })
    );

    setFormData({
      name: "",
      price: "",
      image: "",
      slug: "",
      complectations: [emptyComplectation()],
    });
  };

  const handleComplectationChange = (
    index: number,
    field: keyof Complectation,
    value: string
  ) => {
    const updated = [...formData.complectations];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, complectations: updated });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-slate-800 mb-1">
          Yangi model
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Nomi"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />
          <input
            placeholder="Narxi"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />
          <input
            placeholder="Rasm URL"
            value={formData.image}
            onChange={(e) =>
              setFormData({ ...formData, image: e.target.value })
            }
            className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />
          <input
            required
            placeholder="Slug"
            value={formData.slug}
            onChange={(e) =>
              setFormData({ ...formData, slug: e.target.value })
            }
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />

          <div className="sm:col-span-2 space-y-3">
            <p className="text-sm font-medium text-slate-700">
              Komplektatsiyalar
            </p>
            {formData.complectations.map((item, index) => (
              <div
                key={index}
                className="grid gap-3 sm:grid-cols-3 p-4 rounded-xl bg-slate-50 border border-slate-100"
              >
                <input
                  placeholder="Nomi"
                  value={item.name}
                  onChange={(e) =>
                    handleComplectationChange(index, "name", e.target.value)
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Tavsif"
                  value={item.title}
                  onChange={(e) =>
                    handleComplectationChange(index, "title", e.target.value)
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
                <input
                  placeholder="Narxi"
                  value={item.price}
                  onChange={(e) =>
                    handleComplectationChange(index, "price", e.target.value)
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setFormData({
                  ...formData,
                  complectations: [
                    ...formData.complectations,
                    emptyComplectation(),
                  ],
                })
              }
              className="text-sm text-violet-600 font-medium hover:text-violet-800"
            >
              + Komplektatsiya qo'shish
            </button>
          </div>

          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-xl transition-colors"
          >
            <HiOutlinePlus className="w-5 h-5" />
            Model qo'shish
          </button>
        </form>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Mavjud modellar ({models.length})
        </h3>
        {models.length === 0 ? (
          <p className="text-sm text-slate-500 bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            Hali model yo'q.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {models.map((model) => (
              <article
                key={model.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group"
              >
                {model.image ? (
                  <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-40 object-cover bg-slate-100"
                  />
                ) : (
                  <div className="w-full h-40 bg-slate-100 flex items-center justify-center text-slate-400 text-sm">
                    Rasm yo'q
                  </div>
                )}
                <div className="p-4">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="font-semibold text-slate-800">
                        {model.name}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        /cars/{model.slug}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(removeModel(model.id))}
                      className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="O'chirish"
                    >
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-violet-600 font-medium mt-2 text-sm">
                    {model.price || "—"}
                  </p>
                  {model.complectations.length > 0 && (
                    <ul className="mt-3 space-y-1 text-xs text-slate-500">
                      {model.complectations.map((c, i) => (
                        <li key={i}>
                          {c.name} — {c.price}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HandleModels;

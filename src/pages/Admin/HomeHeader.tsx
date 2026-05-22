import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hook";
import { updateHeader } from "../../store/headerSlice";
import { HiOutlineSave, HiOutlinePlay } from "react-icons/hi";

function HomeHeader() {
  const dispatch = useAppDispatch();
  const header = useAppSelector((s) => s.header);

  const [title, setTitle] = useState(header.title);
  const [videoUrl, setVideoUrl] = useState(header.videoUrl);

  useEffect(() => {
    setTitle(header.title);
    setVideoUrl(header.videoUrl);
  }, [header.title, header.videoUrl]);

  const save = () => {
    dispatch(updateHeader({ title, videoUrl }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700 mb-1.5 block">
              Sarlavha
            </span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
              
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="text-sm font-medium text-slate-700 mb-1.5 block">
              Video URL
            </span>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 transition"
              
            />
          </label>
        </div>

        <button
          type="button"
          onClick={save}
          className="mt-6 inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-md shadow-violet-200 transition-colors"
        >
          <HiOutlineSave className="w-5 h-5" />
          Saqlash
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          
        <div className="relative aspect-video bg-slate-900">
          {header.videoUrl ? (
            <video
              key={header.videoUrl}
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={header.videoUrl} />
            </video>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-sm">
              Video URL kiritilmagan
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-3xl sm:text-5xl font-bold text-white italic tracking-tight">
              {header.title}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeHeader;

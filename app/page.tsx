export default function Home() {
  const categories = [
    "🛒 خرید",
    "🛠 خدمات",
    "🏥 پزشکی",
    "🍽 رستوران",
    "🏭 تولید",
    "🎓 آموزش",
  ];

  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-6 py-16">

        <h1 className="text-5xl font-extrabold">
          چی‌کجا
        </h1>

        <p className="mt-3 text-2xl font-semibold">
          امروز دنبال چی هستی؟
        </p>

        <input
          className="mt-8 w-full rounded-2xl border p-5 text-lg outline-none focus:ring-2"
          placeholder="مثلاً: تعمیرگاه، دندانپزشک، ابزار مبل..."
        />

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((item) => (
            <button
              key={item}
              className="rounded-2xl border p-6 text-lg transition hover:scale-105 hover:shadow-lg"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-black p-8 text-white">
          <h2 className="text-2xl font-bold">
            کسب‌وکارت را آنلاین کن
          </h2>

          <p className="mt-3 text-gray-300">
            کمتر از ۳ دقیقه زمان می‌برد.
          </p>

          <button className="mt-6 rounded-xl bg-white px-6 py-3 text-black">
            شروع ثبت کسب‌وکار
          </button>
        </div>

      </section>
    </main>
  );
}

export function Demos() {
  return (
    <section
      className="bg-white text-black py-24 px-6 overflow-hidden"
      id="demos"
    >
      <div className="flex justify-between items-end mb-12">
        <h2 className="text-8xl font-bold leading-none">DEMOS</h2>
        <div className="text-right text-xs font-bold">
          STORAGE_CAPACITY: 98%
          <br />
          UPLOADING_LOGS...
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-12 md:col-span-8 brutalist-border p-1 bg-black">
          <img
            alt="Technical Dashboard"
            className="w-full grayscale brightness-75 hover:brightness-100"
            src="/demos/demo1.png"
          />
        </div>
        <div className="col-span-6 md:col-span-4 brutalist-border p-1 bg-black">
          <img
            alt="Demo Thumbnail 1"
            className="w-full h-full object-cover grayscale"
            src="/demos/demo2.png"
          />
        </div>
        <div className="col-span-6 md:col-span-3 brutalist-border p-1 bg-black">
          <img
            alt="Demo Thumbnail 2"
            className="w-full h-full object-cover grayscale"
            src="/demos/demo3.png"
          />
        </div>
        <div className="col-span-12 md:col-span-9 brutalist-border p-1 bg-black">
          <img
            alt="Demo Thumbnail 3"
            className="w-full h-[300px] object-cover grayscale"
            src="/demos/demo4.png"
          />
        </div>
      </div>
    </section>
  );
}

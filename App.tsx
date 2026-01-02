import { useState } from "react";
import logo from "./assets/logo.png";

function App() {
  const [title, setTitle] = useState("");
  const [witness, setWitness] = useState("");
  const [text, setText] = useState("");
  const [imgage, setImage] = useState("");
  const [opacity, setOpacity] = useState(60);
  return (
    <>
      <div dir="rtl" className="">
        <form className="max-w-md mr-10 mt-10 space-y-6">
          {/* File Upload */}
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="dropzone-file"
              className="flex flex-col items-center justify-center w-full h-64 bg-neutral-secondary-medium border border-dashed border-default-strong rounded-base cursor-pointer hover:bg-neutral-tertiary-medium"
            >
              <div className="flex flex-col items-center justify-center text-body pt-5 pb-6">
                <svg
                  className="w-8 h-8 mb-4"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 17h3a3 3 0 0 0 0-6h-.025a5.56 5.56 0 0 0 .025-.5A5.5 5.5 0 0 0 7.207 9.021C7.137 9.017 7.071 9 7 9a4 4 0 1 0 0 8h2.167M12 19v-9m0 0-2 2m2-2 2 2"
                  />
                </svg>
                <p className="mb-2 text-sm">
                  <span className="font-semibold">Click to upload</span> or drag
                  and drop
                </p>
                <p className="text-xs">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
              </div>
              <input
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    const fileUrl = URL.createObjectURL(e.target.files[0]);
                    setImage(fileUrl);
                  }
                }}
                id="dropzone-file"
                type="file"
                className="hidden"
              />
            </label>
          </div>
          {/* Opacity Slider */}
          <div className="flex items-center justify-center w-full gap-4">
            <label
              htmlFor="steps-range"
              className="block mb-2.5 text-sm font-medium text-heading"
            >
              الشفافيه
            </label>
            <input
              id="steps-range"
              type="range"
              min="0"
              max="100"
              step={5}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full h-2  bg-linear-to-l from-black/70 to-black/0 rounded-full appearance-none cursor-pointer"
            />
            <input
              value={opacity}
              disabled
              type="number"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-base rounded-base focus:ring-brand focus:border-brand block w-1/4 px-4 py-3.5 shadow-xs placeholder:text-body text-center"
            />
          </div>
          {/* Title */}
          <div>
            <label className="block mb-2.5 text-sm font-medium text-heading">
              الموضوع
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              id="visitors"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-base rounded-base focus:ring-brand focus:border-brand block w-full px-4 py-3.5 shadow-xs placeholder:text-body"
              placeholder=""
              required
            />
          </div>
          {/* Text Area */}
          <div>
            <label className="block mb-2.5 text-sm font-medium text-heading">
              الاية او النص
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              id="visitors"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-base rounded-base focus:ring-brand focus:border-brand block w-full px-4 py-3.5 shadow-xs placeholder:text-body"
              placeholder=""
              required
            />
          </div>
          {/* Witness */}
          <div>
            <label className="block mb-2.5 text-sm font-medium text-heading">
              الشاهد او المرجع
            </label>
            <input
              value={witness}
              onChange={(e) => setWitness(e.target.value)}
              type="text"
              id="visitors"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-base rounded-base focus:ring-brand focus:border-brand block w-full px-4 py-3.5 shadow-xs placeholder:text-body"
              placeholder=""
              required
            />
          </div>
        </form>
      </div>
      <Card
        title={title}
        witness={witness}
        text={text}
        background={imgage}
        opacity={opacity}
      />
    </>
  );
}

export default App;

function Card({
  title = "",
  witness = "",
  text = "",
  background = "",
  opacity = 60,
}: {
  title: string;
  witness: string;
  text: string;
  background: string;
  opacity?: number;
}) {
  return (
    <>
      <div id="card" dir="rtl" className="absolute  w-fit left-20 top-20">
        {/* Background Image */}
        <img
          className=" w-140 h-200 z-0 object-cover  object-center"
          src={background}
          alt=""
        />
        {/* Logo */}
        <img
          className="absolute  size-25 bottom-2 left-1/2 transform -translate-x-1/2  z-21"
          src={logo}
          alt=""
        />
        {/* Family Name  */}
        <div
          className="absolute top-10 left-1/2 transform -translate-x-1/2 
                bg-white rounded-2xl w-60 h-10 
                flex items-center justify-center 
                z-30"
        >
          <p className="text-black font-bold">أسرة الشهيد مارمينا العجائبي</p>
        </div>
        {/* Overlay */}
        <div
          style={{ opacity: opacity / 100 }}
          className={`absolute top-0 w-140 h-200 bg-black   z-20`}
        />
        <div className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2  border border-white rounded-2xl p-10 w-110 h-170 z-10 "></div>
        {/* Content  */}
        <div
          dir="rtl"
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
             z-30 text-white font-bold text-center text-2xl leading-loose w-95 flex flex-col items-center justify-center space-y-6"
        >
          <div className=" rounded-lg bg-black/60 w-fit px-5 ">
            <p className="text-white text-center">{title}</p>
          </div>
          <pre>{text}</pre>
          <div className=" rounded-lg bg-black/60  w-fit px-5 ">
            <p className="text-white text-center">{witness}</p>
          </div>
        </div>
      </div>
    </>
  );
}

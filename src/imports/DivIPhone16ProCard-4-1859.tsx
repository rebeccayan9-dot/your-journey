// Scent detail sheet that slides up from the Journey map when a dot is tapped.

const chipCls =
  "bg-paper-2 h-[32.268px] relative rounded-[99px] shrink-0";
const chipBorder =
  "absolute border-transparent border-0 inset-0 pointer-events-none rounded-[99px]";
const chipText =
  "-translate-x-1/2 absolute font-ui leading-[17.52px] text-ink-2 text-[12px] text-center top-[6.75px] whitespace-nowrap";

function Quote() {
  return (
    <div className="min-h-[134.243px] w-[343.994px]" data-name="p">
      <p className="t-voice-sm w-[344px]">{`"First encountered on a warm evening in a walled garden. The sweetness arrived before I could name it and almost overpowering, but with a quiet grace underneath."`}</p>
    </div>
  );
}

function Tags() {
  return (
    <div className="flex gap-[8px] items-center mt-[20px]">
      <div className={`${chipCls} w-[74.203px]`}>
        <div aria-hidden="true" className={chipBorder} />
        <p className={`${chipText} left-[37.37px]`}>dreamy</p>
      </div>
      <div className={`${chipCls} w-[68.512px]`}>
        <div aria-hidden="true" className={chipBorder} />
        <p className={`${chipText} left-[34.87px]`}>tender</p>
      </div>
      <div className="bg-honey h-[30.974px] relative rounded-full shrink-0 px-[12.68px] flex items-center">
        <p className="font-ui text-[12px] text-white whitespace-nowrap">Nostalgic</p>
      </div>
    </div>
  );
}

function Rating() {
  const filled = 3;
  return (
    <div className="flex gap-[11.995px] h-[20.962px] items-center mt-[19px] w-[343.994px]" aria-label="Pleasantness 3 of 5">
      <div className="h-[6.995px] relative shrink-0 w-[58.942px] flex gap-[5.992px] items-start">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className={`${i < filled ? "bg-honey" : "bg-line-strong"} rounded-full shrink-0 size-[6.995px]`} />
        ))}
      </div>
      <p className="t-caption whitespace-nowrap">Pleasant</p>
    </div>
  );
}

function Actions() {
  return (
    <div className="flex gap-[11.989px] h-[50.672px] items-start mt-[8px] w-[344.005px]">
      <button type="button" className="btn btn-primary flex-[1_0_0] min-w-px relative border-0 cursor-pointer">
        <span className="whitespace-nowrap">Smell this now</span>
      </button>
      <button type="button" className="btn btn-secondary flex-[1_0_0] min-w-px relative border-0 cursor-pointer">
        <span className="whitespace-nowrap">Add a note</span>
      </button>
    </div>
  );
}

function Body() {
  return (
    <div className="absolute bg-paper flex flex-col h-[532px] items-start left-0 overflow-clip top-[260px] w-[402px]">
      <div className="flex flex-col pt-[20px] px-[28px] w-full">
        <Quote />
        <Tags />
        <Rating />
        <div className="bg-line h-[0.992px] mt-[20px] w-[343.994px]" />
        <Actions />
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="h-[43.311px] relative shrink-0 w-[122px]">
      <p className="absolute t-label left-0 top-0">{label}</p>
      <p className="absolute font-ui leading-[28.56px] left-0 text-ink text-[14px] top-[14.31px]">{value}</p>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute h-[260px] left-0 top-0 w-[402px]" style={{ background: "var(--mem-rose)" }}>
      <div className="absolute bg-card h-[26.857px] left-[300.46px] rounded-full top-[23.99px] w-[79.537px]">
        <div className="absolute bg-[#F1C2BC] left-[12px] rounded-full size-[5.992px] top-[10.43px]" />
        <p className="absolute t-label left-[23.98px] top-[6.37px] whitespace-nowrap" style={{ color: "var(--ink-2)" }}>floral</p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] h-[166px] items-start left-0 pt-[47.992px] px-[28px] top-[94px] w-[402px]">
        <div className="h-[42.237px] relative shrink-0 w-full">
          <p className="absolute t-voice left-0 top-[2px] whitespace-nowrap">Osmanthus</p>
        </div>
        <div className="content-stretch flex gap-[35px] items-center not-italic relative shrink-0 whitespace-nowrap">
          <Meta label="Encountered" value="14 September 2025" />
          <Meta label="Location" value="New York, NY" />
        </div>
      </div>
    </div>
  );
}

export default function DivIPhone16ProCard({ onBack }: { onBack?: () => void }) {
  return (
    <div className="relative size-full" data-name="div - iPhone 16 Pro_card">
      <div className="absolute bg-[rgba(255,255,255,0)] h-[792px] left-0 overflow-clip rounded-tl-[28px] rounded-tr-[28px] shadow-[0_24px_64px_rgba(44,31,20,0.18),0_2px_10px_rgba(44,31,20,0.08)] top-0 w-[402px]">
        <Body />
        <Header />
        <button
          type="button"
          className="-translate-x-1/2 absolute bg-transparent border-0 p-0 t-caption font-medium left-[46.46px] text-center top-[23.86px] whitespace-nowrap cursor-pointer"
          onClick={onBack}
        >
          ← back
        </button>
      </div>
    </div>
  );
}

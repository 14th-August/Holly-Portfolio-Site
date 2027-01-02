import { site } from "@/utils/site";

/* Holly's logo as live text, so it stays sharp on every screen. Everything is
   sized in em, so the parent sets its size and weight. The negative
   right margins cancel the spacing after each last letter so the lines centre. */
export default function Logo() {
  return (
    <span className="block text-center font-logo uppercase">
      <span className="block leading-[1.4] tracking-[0.15em] -mr-[0.15em]">
        {site.name}
      </span>
      <span className="flex justify-center gap-[0.5em] -mt-[0.5em] text-[0.6em] leading-[1.6667] tracking-[0.15em] -mr-[0.15em]">
        <span lang="ko" className="font-logo-ko font-normal tracking-normal">홀리</span>
        {site.role}
      </span>
    </span>
  );
}

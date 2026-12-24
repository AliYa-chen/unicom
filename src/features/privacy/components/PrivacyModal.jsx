import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ShieldCheck, X } from "lucide-react";
import privacyMarkdown from "@docs/api-and-privacy.md?raw";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogIcon,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";
import { extractMarkdownTitle, renderMarkdownSections } from "@/features/privacy/utils/markdown";

const PRIVACY_TITLE = "隐私、Cookie 与 Token 说明";
const INITIAL_DOCUMENT = Object.freeze({
  title: extractMarkdownTitle(privacyMarkdown, PRIVACY_TITLE),
  sections: Object.freeze([]),
});

export default function PrivacyModal({
  open = false,
  onOpenChange,
  returnFocusTarget = null,
}) {
  const titleId = useId();
  const contentScrollRef = useRef(null);
  const loadPromiseRef = useRef(null);
  const mountedRef = useRef(false);
  const [privacyDocument, setPrivacyDocument] = useState(INITIAL_DOCUMENT);
  const [privacyError, setPrivacyError] = useState("");
  const privacyDocumentRef = useRef(INITIAL_DOCUMENT);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const loadPrivacyDocument = useCallback(async () => {
    if (privacyDocumentRef.current.sections.length) return privacyDocumentRef.current;
    if (loadPromiseRef.current) return loadPromiseRef.current;

    setPrivacyError("");
    const promise = import("markdown-it")
      .then(({ default: MarkdownIt }) => {
        const nextDocument = renderMarkdownSections(privacyMarkdown, MarkdownIt, PRIVACY_TITLE);
        privacyDocumentRef.current = nextDocument;
        if (mountedRef.current) setPrivacyDocument(nextDocument);
        return nextDocument;
      })
      .catch(() => {
        if (mountedRef.current) setPrivacyError("隐私说明加载失败，请重试");
        return null;
      })
      .finally(() => {
        loadPromiseRef.current = null;
      });

    loadPromiseRef.current = promise;
    return promise;
  }, []);

  useEffect(() => {
    if (!open) return;
    void loadPrivacyDocument();
    if (contentScrollRef.current) contentScrollRef.current.scrollTop = 0;
  }, [loadPrivacyDocument, open]);

  return (
    <GlassDialog
      open={open}
      onOpenChange={onOpenChange}
      closeOnOutsidePress={false}
    >
      <GlassDialogContent
        initialFocus="content"
        finalFocus={() => returnFocusTarget?.isConnected ? returnFocusTarget : undefined}
        className="privacy-modal-react !w-[min(42rem,calc(100%-2rem))] !p-0 !gap-0 overflow-hidden sm:!max-h-[calc(100dvh-3rem)]"
      >
        <div className="flex min-h-0 flex-col overflow-hidden">
          <div className="flex shrink-0 items-start justify-between gap-3 border-b border-black/10 p-5 sm:p-6 dark:border-white/10">
            <div className="flex min-w-0 items-start gap-3">
              <GlassDialogIcon>
                <ShieldCheck aria-hidden="true" />
              </GlassDialogIcon>
              <div className="min-w-0">
                <GlassDialogTitle id={titleId}>{privacyDocument.title}</GlassDialogTitle>
                <GlassDialogDescription className="mt-1 text-xs">账号凭证仅用于登录和查询，请在可信设备上使用</GlassDialogDescription>
              </div>
            </div>

            <GlassDialogClose className="w-12 shrink-0 !px-0" aria-label="关闭" title="关闭">
              <X aria-hidden="true" />
            </GlassDialogClose>
          </div>

          <div ref={contentScrollRef} className="min-h-0 flex-1 overflow-y-auto">
            {privacyDocument.sections.length ? (
              <article className="privacy-markdown">
                {privacyDocument.sections.map((section, index) => (
                  <section
                    key={`${index}-${section.title}`}
                    className={`privacy-section ${section.title ? "" : "privacy-intro"}`}
                  >
                    {section.title && <h2 className="privacy-section-title">{section.title}</h2>}
                    <div className="privacy-section-body" dangerouslySetInnerHTML={{ __html: section.html }} />
                  </section>
                ))}
              </article>
            ) : (
              <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-center text-sm text-zinc-500 dark:text-zinc-400" role="status">
                <p>{privacyError || "正在加载隐私说明…"}</p>
                {privacyError && (
                  <GlassButton
                    className="mt-2"
                    onClick={loadPrivacyDocument}
                  >
                    重新加载
                  </GlassButton>
                )}
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-end border-t border-black/10 p-4 sm:px-6 dark:border-white/10">
            <GlassDialogClose>我知道了</GlassDialogClose>
          </div>
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}

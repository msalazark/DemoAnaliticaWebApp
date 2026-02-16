export function pushDL(eventObj: Record<string, any>) {
  (window as any).dataLayer = (window as any).dataLayer || [];
  (window as any).dataLayer.push(eventObj);
}

export function trackPageView(path: string) {
  pushDL({
    event: "page_view",
    page_path: path,
    page_title: document.title,
  });
}

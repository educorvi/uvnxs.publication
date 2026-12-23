export async function loadDguvComponents(waitFor: string | string[]) {
  // skip if already imported
  if (typeof waitFor === 'string') {
    if (customElements.get(waitFor)) {
      return;
    }
  } else {
    if (waitFor.every((el) => customElements.get(el))) {
      return;
    }
  }
  // @ts-ignore
  await import('@untrouble/dguv-angular-elements/dist/bundle/dguv-elements.js');
  if (typeof waitFor === 'string') {
    await customElements.whenDefined(waitFor)
  } else {
    await Promise.all(waitFor.map((el) => customElements.whenDefined(el)))
  }
}

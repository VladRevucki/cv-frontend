import { useToast } from '../../../shared/ui';

export function useCopy() {
  const { showToast } = useToast();

  const copy = (text: string, label: string) => {
    const fallback = () => {
      try {
        const temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        /* noop */
      }
      showToast(label);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(fallback);
    } else {
      fallback();
    }
  };

  return { copy };
}

export { useCopy as default };

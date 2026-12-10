/** 프로젝트 카테고리는 문자열 하나(기존 데이터) 또는 문자열 배열(복수)로 저장된다. */
export type ProjectCategoryValue = string | string[] | null | undefined;

export function getProjectCategories(value: ProjectCategoryValue): string[] {
  const list = Array.isArray(value) ? value : [value];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of list) {
    const text = typeof item === 'string' ? item.trim() : '';
    if (text && !seen.has(text)) {
      seen.add(text);
      result.push(text);
    }
  }
  return result;
}

/** 저장값은 한국어이므로 영어 화면에서는 표시용 라벨로 바꾼다. */
const ENGLISH_CATEGORY_LABELS: Record<string, string> = {
  프론트엔드: 'Frontend',
  풀스택: 'Full-stack',
  디자인: 'Design',
};

export function getCategoryLabel(value: string, locale?: string): string {
  if (locale?.startsWith('en')) return ENGLISH_CATEGORY_LABELS[value] ?? value;
  return value;
}

export function formatProjectCategories(
  value: ProjectCategoryValue,
  locale?: string
): string {
  return getProjectCategories(value)
    .map((item) => getCategoryLabel(item, locale))
    .join(' · ');
}

/** 폼 전송값(JSON 배열 문자열 또는 단일 문자열)을 카테고리 배열로 바꾼다. */
export function parseCategoryInput(raw: FormDataEntryValue | null): string[] {
  if (typeof raw !== 'string') return [];
  const text = raw.trim();
  if (!text) return [];
  if (text.startsWith('[')) {
    try {
      return getProjectCategories(JSON.parse(text) as string[]);
    } catch {
      return [];
    }
  }
  return getProjectCategories(text);
}

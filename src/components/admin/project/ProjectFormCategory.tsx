'use client';

import { PROJECT_CATEGORIES } from '@/app/lib/constants';
import { getProjectCategories } from '@/utils/projectCategory';
import { useFormContext } from 'react-hook-form';

export default function ProjectFormCategory() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  register('category', {
    validate: (value) =>
      getProjectCategories(value).length > 0 ||
      '카테고리를 하나 이상 선택해주세요.',
  });
  const selected = getProjectCategories(watch('category'));

  const toggle = (category: string) => {
    const next = selected.includes(category)
      ? selected.filter((item) => item !== category)
      : [...selected, category];
    setValue('category', next, { shouldDirty: true, shouldValidate: true });
  };

  return (
    <fieldset>
      <legend className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
        <span>카테고리</span>
        <span className="text-xs font-medium text-red-600">
          필수 · 복수 선택
        </span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {PROJECT_CATEGORIES.map((category) => (
          <label
            key={category}
            className="has-[:checked]:border-seagull-500 has-[:checked]:bg-seagull-50 has-[:focus-visible]:ring-seagull-100 flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm has-[:focus-visible]:ring-2"
          >
            <input
              type="checkbox"
              checked={selected.includes(category)}
              onChange={() => toggle(category)}
              className="size-4"
            />
            {category}
          </label>
        ))}
      </div>
      {errors.category && (
        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
          {String(errors.category?.message)}
        </p>
      )}
    </fieldset>
  );
}

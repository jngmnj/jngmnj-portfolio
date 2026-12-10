import { Timestamp } from 'firebase-admin/firestore';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminDb } from '../../../../lib/firebaseAdmin';
import { parseCategoryInput } from '../../../../utils/projectCategory';

function parseJsonField<T>(value: string, fallback: T, fieldName: string): T {
  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    throw new Error(`Invalid ${fieldName}`);
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const visibility = formData.get('isPublic');
    if (visibility !== null && visibility !== 'true' && visibility !== 'false') {
      return NextResponse.json({ error: 'Invalid isPublic' }, { status: 400 });
    }

    const title = formData.get('title') as string;
    const titleEn = formData.get('titleEn') as string;
    const description = formData.get('description') as string;
    const descriptionEn = formData.get('descriptionEn') as string;
    const image = formData.get('image') as string;
    const technologies = formData.get('technologies') as string;
    const githubUrl = formData.get('githubUrl') as string;
    const liveUrl = formData.get('liveUrl') as string;
    const categories = parseCategoryInput(formData.get('category'));
    const realTitle = (formData.get('realTitle') as string | null) ?? '';
    const memo = (formData.get('memo') as string | null) ?? '';
    const detail = formData.get('detail') as string;

    const technologiesArray = parseJsonField<string[]>(
      technologies,
      [],
      'technologies'
    );
    const detailObj = parseJsonField<Record<string, unknown> | null>(
      detail,
      null,
      'detail'
    );

    const createdAtTimestamp = Timestamp.now();

    const projectRequest = {
      isPublic: visibility !== 'false',
      title,
      titleEn: titleEn || '',
      description,
      descriptionEn: descriptionEn || '',
      image,
      technologies: technologiesArray,
      githubUrl,
      liveUrl: liveUrl || '',
      category: categories,
      detail: detailObj,
      createdAt: createdAtTimestamp,
    };

    const db = getAdminDb();
    const docRef = await db.collection('projects').add(projectRequest);
    if (realTitle || memo) {
      await db
        .collection('projectPrivate')
        .doc(docRef.id)
        .set({ realTitle, memo });
    }
    return NextResponse.json({ id: docRef.id });
  } catch (error) {
    console.error('Error:', error);
    if (error instanceof Error && error.message.startsWith('Invalid ')) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}

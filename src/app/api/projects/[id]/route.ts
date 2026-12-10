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

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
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
    const realTitle = formData.get('realTitle');
    const memo = formData.get('memo');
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

    const updatedAtTimestamp = Timestamp.now();

    const projectUpdate = {
      ...(visibility !== null ? { isPublic: visibility === 'true' } : {}),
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
      updatedAt: updatedAtTimestamp,
    };

    const db = getAdminDb();
    await db.collection('projects').doc(id).update(projectUpdate);
    if (typeof realTitle === 'string' || typeof memo === 'string') {
      await db
        .collection('projectPrivate')
        .doc(id)
        .set(
          {
            ...(typeof realTitle === 'string' ? { realTitle } : {}),
            ...(typeof memo === 'string' ? { memo } : {}),
          },
          { merge: true }
        );
    }

    return NextResponse.json({
      id,
      message: 'Updated successfully',
    });
  } catch (error) {
    console.error('Error:', error);
    if (error instanceof Error && error.message.startsWith('Invalid ')) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getAdminDb();
    await db.collection('projects').doc(id).delete();
    await db.collection('projectPrivate').doc(id).delete();

    return NextResponse.json({
      id,
      message: 'Deleted successfully',
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { writeFile } from 'fs/promises';
import { join } from 'path';

// GET all media
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');
    const authorId = searchParams.get('authorId');
    const type = searchParams.get('type');

    const where: any = {};
    
    if (projectId) {
      where.projectId = projectId;
    }
    
    if (authorId) {
      where.authorId = authorId;
    }
    
    if (type) {
      where.type = type;
    }

    const media = await prisma.media.findMany({
      where,
      include: {
        author: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        project: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(media);
  } catch (error) {
    console.error('Error fetching media:', error);
    return NextResponse.json(
      { error: 'Failed to fetch media' },
      { status: 500 }
    );
  }
}

// POST upload new media
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const file = formData.get('file') as File;
    const projectId = formData.get('projectId') as string;
    const authorId = formData.get('authorId') as string;
    const altText = formData.get('altText') as string;
    const caption = formData.get('caption') as string;

    if (!file || !authorId) {
      return NextResponse.json(
        { error: 'Missing file or authorId' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = file.name;
    const fileExtension = originalName.split('.').pop();
    const filename = `${timestamp}.${fileExtension}`;

    // Define file path
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    const filePath = join(uploadDir, filename);

    // Ensure upload directory exists
    const fs = require('fs');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Write file to disk
    await writeFile(filePath, buffer);

    // Determine media type
    let mediaType = 'IMAGE';
    if (file.type.startsWith('video/')) {
      mediaType = 'VIDEO';
    } else if (file.type.startsWith('application/')) {
      mediaType = 'DOCUMENT';
    }

    // Get image dimensions if it's an image
    let width = null;
    let height = null;
    if (mediaType === 'IMAGE') {
      const { createCanvas, loadImage } = require('canvas');
      const image = await loadImage(filePath);
      width = image.width;
      height = image.height;
    }

    // Save media info to database
    const media = await prisma.media.create({
      data: {
        filename,
        originalName,
        filePath: `/uploads/${filename}`,
        fileSize: file.size,
        mimeType: file.type,
        type: mediaType,
        altText,
        caption,
        width,
        height,
        authorId,
        projectId: projectId || null,
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        project: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    return NextResponse.json(media, { status: 201 });
  } catch (error) {
    console.error('Error uploading media:', error);
    return NextResponse.json(
      { error: 'Failed to upload media' },
      { status: 500 }
    );
  }
}

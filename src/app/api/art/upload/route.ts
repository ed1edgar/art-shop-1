import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { ProjectCategory } from '@prisma/client';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Extract basic fields
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const artType = formData.get('artType') as 'virtual' | 'physical';
    const designType = formData.get('designType') as string;
    const category = formData.get('category') as string;
    const isForSale = formData.get('isForSale') === 'true';
    const altText = formData.get('altText') as string;
    const price = formData.get('price') ? parseFloat(formData.get('price') as string) : null;
    const tags = formData.get('tags') ? JSON.parse(formData.get('tags') as string) : [];
    const dimensions = formData.get('dimensions') ? JSON.parse(formData.get('dimensions') as string) : null;
    const materials = formData.get('materials') ? JSON.parse(formData.get('materials') as string) : [];
    const digitalFormat = formData.get('digitalFormat') ? JSON.parse(formData.get('digitalFormat') as string) : null;
    
    const file = formData.get('file') as File;

    // Validate required fields
    if (!title || !description || !artType || !designType || !category || !file) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Handle file upload
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = file.name;
    const fileExtension = originalName.split('.').pop();
    const filename = `${timestamp}.${fileExtension}`;

    // Define file path
    const uploadDir = join(process.cwd(), 'public', 'uploads', 'art');
    const filePath = join(uploadDir, filename);

    // Ensure upload directory exists
    const fs = require('fs');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Write file to disk
    await writeFile(filePath, buffer);

    // Determine media type
    let mediaType: 'IMAGE' | 'VIDEO' | 'DOCUMENT' = 'IMAGE';
    if (file.type.startsWith('video/')) {
      mediaType = 'VIDEO';
    } else if (file.type.startsWith('application/')) {
      mediaType = 'DOCUMENT';
    }

    // Get image dimensions if it's an image (skip canvas dependency for now)
    let width = null;
    let height = null;
    if (mediaType === 'IMAGE') {
      try {
        // For now, we'll skip image dimension extraction to avoid canvas dependency
        // In production, you might want to implement this with a proper image processing library
        console.log('Image file detected, skipping dimension extraction for now');
      } catch (error) {
        console.warn('Could not get image dimensions:', error);
      }
    }

    // Get the actual user ID from authentication or use admin user
    let authorId = 'default-user-id';
    try {
      // Try to get the admin user we created
      const adminUser = await prisma.user.findFirst({
        where: { role: 'ADMIN' }
      });
      if (adminUser) {
        authorId = adminUser.id;
      }
    } catch (error) {
      console.warn('Could not find admin user, using default ID:', error);
    }

    // Create the media record first
    const media = await prisma.media.create({
      data: {
        filename,
        originalName,
        filePath: `/uploads/art/${filename}`,
        fileSize: file.size,
        mimeType: file.type,
        type: mediaType,
        altText,
        caption: description,
        width,
        height,
        authorId,
      },
    });

    // Create a project record for the art
    // Map art categories to existing ProjectCategory enum values
    const categoryMap: Record<string, ProjectCategory> = {
      'abstract': ProjectCategory.DIGITAL_ART,
      'contemporary': ProjectCategory.DIGITAL_ART,
      'modern': ProjectCategory.DIGITAL_ART,
      'classical': ProjectCategory.DIGITAL_ART,
      'portrait': ProjectCategory.PHOTOGRAPHY,
      'landscape': ProjectCategory.PHOTOGRAPHY,
      'still_life': ProjectCategory.PHOTOGRAPHY,
      'conceptual': ProjectCategory.DESIGN,
      'minimalist': ProjectCategory.DESIGN,
      'surreal': ProjectCategory.DIGITAL_ART
    };

    const projectCategory = categoryMap[category.toLowerCase()] || ProjectCategory.DIGITAL_ART;

    const project = await prisma.project.create({
      data: {
        title,
        description,
        category: projectCategory,
        demoLink: null,
        sourceLink: null,
        tech: designType,
        isPublished: true,
        featured: false,
        authorId,
      },
    });

    // Update the media record to link to the project
    await prisma.media.update({
      where: { id: media.id },
      data: { projectId: project.id },
    });

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Art uploaded successfully',
      data: {
        project,
        media,
        artDetails: {
          artType,
          designType,
          category,
          isForSale,
          price,
          tags,
          dimensions,
          materials,
          digitalFormat
        }
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Error uploading art:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to upload art';
    return NextResponse.json(
      { 
        error: errorMessage,
        details: error instanceof Error ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}

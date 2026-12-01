
import prisma from "../config/prisma";
import { AssignmentStatus } from "../generated/prisma/client";


interface CreateAssignmentInput {
  description: string;
  category: string;
  wordCount: number;
  dueDate: string;
  clientName: string;
  clientEmail: string;
  writerName: string;
  writerSpeciality: string;
  totalAmount: number;
  advance: number;
  writerPayment: number;
}

interface UpdateAssignmentInput {
  description: string;
  category: string;
  wordCount: number;
  dueDate: string;
  clientName: string;
  clientEmail: string;
  writerName: string;
  writerSpeciality: string;
  totalAmount: number;
  advance: number;
  writerPayment: number;
}

export const createAssignment = async (
  data: CreateAssignmentInput
) => {
  return prisma.$transaction(async (tx) => {
    // 1. Find or create client
    const client = await tx.client.upsert({
      where: {
        email: data.clientEmail,
      },
      update: {
        name: data.clientName,
      },
      create: {
        name: data.clientName,
        email: data.clientEmail,
      },
    });

    // 2. Find or create writer
    let writer = await tx.writer.findFirst({
      where: {
        name: data.writerName,
        speciality: data.writerSpeciality,
      },
    });

    if (!writer) {
      writer = await tx.writer.create({
        data: {
          name: data.writerName,
          speciality: data.writerSpeciality,
        },
      });
    }

    // 3. Generate assignment code
    const year = new Date().getFullYear();

    const assignmentCount = await tx.assignment.count({
      where: {
        createdAt: {
          gte: new Date(`${year}-01-01T00:00:00.000Z`),
          lt: new Date(`${year + 1}-01-01T00:00:00.000Z`),
        },
      },
    });

    const assignmentCode =
      `AE-${year}-${String(assignmentCount + 1).padStart(4, "0")}`;

    // 4. Create assignment
    const assignment = await tx.assignment.create({
      data: {
        assignmentCode,
        description: data.description,
        category: data.category,
        wordCount: data.wordCount,
        dueDate: new Date(`${data.dueDate}T00:00:00.000Z`),
        totalAmount: data.totalAmount,
        advance: data.advance,
        writerPayment: data.writerPayment,
        clientId: client.id,
        writerId: writer.id,
      },
      include: {
        client: true,
        writer: true,
      },
    });

    return assignment;
  });
};



export const getAllAssignments = async () => {
  const assignments = await prisma.assignment.findMany({
    include: {
      client: true,
      writer: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return assignments.map((assignment) => ({
    id: assignment.id,
    assignmentCode: assignment.assignmentCode,
    description: assignment.description,
    category: assignment.category,
    wordCount: assignment.wordCount,
    dueDate: assignment.dueDate,

    clientName: assignment.client.name,
    clientEmail: assignment.client.email,

    writerName: assignment.writer.name,
    writerSpeciality: assignment.writer.speciality,

    totalAmount: Number(assignment.totalAmount),
    advance: Number(assignment.advance),

    pending:
      Number(assignment.totalAmount) -
      Number(assignment.advance),

    writerPayment: Number(assignment.writerPayment),

    profit:
      Number(assignment.totalAmount) -
      Number(assignment.writerPayment),

    status: assignment.status,
    createdAt: assignment.createdAt,
  }));
};



export const getAssignmentById = async (id: string) => {
  const assignment = await prisma.assignment.findUnique({
    where: { id },
    include: {
      client: true,
      writer: true,
    },
  });

  if (!assignment) {
    return null;
  }

  return {
    id: assignment.id,
    assignmentCode: assignment.assignmentCode,
    description: assignment.description,
    category: assignment.category,
    wordCount: assignment.wordCount,
    dueDate: assignment.dueDate,

    clientName: assignment.client.name,
    clientEmail: assignment.client.email,

    writerName: assignment.writer.name,
    writerSpeciality: assignment.writer.speciality,

    totalAmount: Number(assignment.totalAmount),
    advance: Number(assignment.advance),
    pending:
      Number(assignment.totalAmount) -
      Number(assignment.advance),

    writerPayment: Number(assignment.writerPayment),
    profit:
      Number(assignment.totalAmount) -
      Number(assignment.writerPayment),

    status: assignment.status,
    createdAt: assignment.createdAt,
  };
};


export const updateAssignment = async (
  id: string,
  data: UpdateAssignmentInput
) => {
  return prisma.$transaction(async (tx) => {
    // Check whether assignment exists
    const existingAssignment = await tx.assignment.findUnique({
      where: { id },
    });

    if (!existingAssignment) {
      return null;
    }

    // Find or create client
    const client = await tx.client.upsert({
      where: {
        email: data.clientEmail,
      },
      update: {
        name: data.clientName,
      },
      create: {
        name: data.clientName,
        email: data.clientEmail,
      },
    });

    // Find or create writer
    let writer = await tx.writer.findFirst({
      where: {
        name: data.writerName,
        speciality: data.writerSpeciality,
      },
    });

    if (!writer) {
      writer = await tx.writer.create({
        data: {
          name: data.writerName,
          speciality: data.writerSpeciality,
        },
      });
    }

    // Update assignment
    return tx.assignment.update({
      where: { id },
      data: {
        description: data.description,
        category: data.category,
        wordCount: data.wordCount,
        dueDate: new Date(`${data.dueDate}T00:00:00.000Z`),
        totalAmount: data.totalAmount,
        advance: data.advance,
        writerPayment: data.writerPayment,
        clientId: client.id,
        writerId: writer.id,
      },
      include: {
        client: true,
        writer: true,
      },
    });
  });
};



export const deleteAssignment = async (id: string) => {
  const existingAssignment = await prisma.assignment.findUnique({
    where: { id },
  });

  if (!existingAssignment) {
    return null;
  }

  return prisma.assignment.delete({
    where: { id },
  });
};



export const updateAssignmentStatus = async (
  id: string,
  status: AssignmentStatus
) => {
  const existingAssignment = await prisma.assignment.findUnique({
    where: { id },
  });

  if (!existingAssignment) {
    return null;
  }

  return prisma.assignment.update({
    where: { id },
    data: { status },
    select: {
      id: true,
      assignmentCode: true,
      status: true,
      updatedAt: true,
    },
  });
};

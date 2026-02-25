import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { subjectId } = await request.json();

  // Simulate LLM analyzing Sastra syllabus and previous year question papers
  await new Promise((resolve) => setTimeout(resolve, 3000));

  const mockTopics = [
    { id: 1, title: "Dijkstra's Algorithm", probability: 95 },
    { id: 2, title: "Dynamic Programming - Knapsack Problem", probability: 88 },
    { id: 3, title: "Binary Search Trees - Insertion & Deletion", probability: 82 },
  ];

  return NextResponse.json({ subjectId, topics: mockTopics });
}

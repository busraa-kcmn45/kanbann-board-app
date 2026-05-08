"use client";

import KanbanBoard from "../../components/KanbanBoard";
import { useParams } from "next/navigation";

export default function Page() {
  const params = useParams();

  return (
    <div>
      <h1 className="text-3xl font-bold p-6 text-white">
  Project Rhea
       </h1>

      <KanbanBoard />
    </div>
  );
}
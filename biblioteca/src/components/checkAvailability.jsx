import { useEffect, useState } from "react";
import { subscribe } from "../lib/eventBus";
import { Card, CardContent } from "./ui/card";

let nextId = 0; // para cada atividade ter uma key única

export default function ActivityPanel() {
  const [activities, setActivities] = useState([]); // começa vazio

  useEffect(() => {
    // Ao montar, se inscreve no event bus
    const unsubscribe = subscribe((message) => {
      // Nova atividade no começo, e só as 5 últimas
      setActivities((previous) => [{ id: nextId++, message }, ...previous].slice(0, 5));
    });

    // Cleanup: ao desmontar, cancela a inscrição (evita evento duplicado)
    return unsubscribe;
  }, []); // [] = roda só uma vez, ao montar

  return (
    <Card>
      <CardContent className="space-y-2">
        <h2 className="font-semibold">Atividade recente</h2>

        {activities.length === 0 ? (
          <p className="text-sm text-slate-500">Nenhuma atividade ainda.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {activities.map((activity) => (
              <li key={activity.id}>{activity.message}</li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
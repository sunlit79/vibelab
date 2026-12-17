import clientPromise from "@/lib/mongodb";
import type { CountResponse } from "@/lib/types";

export const dynamic = "force-dynamic";

// counters 컬렉션 문서 모양: { _id: "clicks", cnt: 숫자 }
type CounterDoc = { _id: string; cnt: number };

async function getCounters() {
  const client = await clientPromise;
  return client.db().collection<CounterDoc>("counters"); // DB 이름은 MONGODB_URI에 적힌 것을 사용
}

// 현재 숫자 조회
export async function GET() {
  try {
    const counters = await getCounters();
    const doc = await counters.findOne({ _id: "clicks" });
    return Response.json({ cnt: doc?.cnt ?? 0 } satisfies CountResponse);
  } catch (err) {
    console.error(err);
    return Response.json({ error: "DB 조회 실패" }, { status: 500 });
  }
}

// 숫자 1 증가 (문서가 없으면 새로 만듦)
export async function POST() {
  try {
    const counters = await getCounters();
    const doc = await counters.findOneAndUpdate(
      { _id: "clicks" },
      { $inc: { cnt: 1 } },
      { upsert: true, returnDocument: "after" }
    );
    return Response.json({ cnt: doc?.cnt ?? 0 } satisfies CountResponse);
  } catch (err) {
    console.error(err);
    return Response.json({ error: "DB 저장 실패" }, { status: 500 });
  }
}

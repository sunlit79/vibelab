import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI 환경변수가 없습니다. .env.local 또는 Vercel 설정을 확인하세요.");
}

// 개발 중 코드가 다시 로드될 때마다 연결이 새로 생기지 않도록 전역에 보관
let clientPromise = globalThis._mongoClientPromise;
if (!clientPromise) {
  clientPromise = new MongoClient(uri).connect();
  globalThis._mongoClientPromise = clientPromise;
}

export default clientPromise;

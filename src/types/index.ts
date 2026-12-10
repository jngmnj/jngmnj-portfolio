// import { FirebaseFirestore } from 'firebase/firestore';
import { Timestamp } from 'firebase/firestore';

// Project Tech Stack Categories
export type TechStackCategory =
  | 'frontend'
  | 'styling'
  | 'deployment'
  | 'tools'
  | 'stateManagement'
  | 'backend'
  | 'realtime'
  | 'ai'
  | 'optimization';

export type Post = {
  id?: string; // Firestore 문서 ID (자동 생성)
  title: string; // 게시물 제목
  category: string; // 게시물 카테고리
  content: string; // 게시물 내용
  authorId: string; // 작성자 ID
  authorName?: string; // 작성자 이름 (선택적)
  //   createdAt: FirebaseFirestore.Timestamp; // 작성 시간 (Firestore 타임스탬프)
  createdAt: Timestamp;
  updatedAt?: Timestamp; // 수정 시간 (선택적)
  tags?: string[]; // 태그 (선택적)
  likesCount?: number; // 좋아요 수 (선택적)
  commentsCount?: number; // 댓글 수 (선택적)
  isPublished: boolean; // 게시 여부
  previewImgUrl?: string; // 미리보기 이미지 URL (선택적)
};

/**
 * @deprecated Static project data is being migrated to FirebaseProject.
 */
export type Project = {
  id?: string;
  title: string;
  description: string;
  thumbnail: string;
  images: string[];
  stack: string[];
  links: {
    github: string;
    demo: string;
  };
};

// Firebase용 Project 타입 (더 상세한 버전)
// createdAt과 updatedAt은 서버에서 클라이언트로 전달 시 직렬화된 형태로 변환됨
export type SerializedTimestamp = {
  seconds: number;
  nanoseconds: number;
};

export type FirebaseProject = {
  id?: string;
  /** Missing values on legacy documents default to public. */
  isPublic?: boolean;
  title: string;
  titleEn?: string;
  /** Admin-only. Stored in projectPrivate, never exposed publicly. */
  realTitle?: string;
  /** Admin-only internal memo. Stored in projectPrivate. */
  memo?: string;
  description: string;
  descriptionEn?: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  /** 단일 문자열(기존 데이터) 또는 복수 카테고리 배열 */
  category: string | string[];
  detail?: {
    overview: string;
    overviewEn?: string;
    features: string[];
    featuresEn?: string[];
    images: string[];
    techStack: {
      frontend?: string[];
      styling?: string[];
      deployment?: string[];
      tools?: string[];
      stateManagement?: string[];
      backend?: string[];
      realtime?: string[];
      ai?: string[];
      optimization?: string[];
    };
    timeline: {
      startDate: string;
      endDate: string;
      duration: string;
    };
    team: {
      size: number;
      role: string;
      roleEn?: string;
      responsibilities: string[];
      responsibilitiesEn?: string[];
    };
    contributions?: {
      title: string;
      titleEn?: string;
      details: {
        text: string;
        textEn?: string;
        link?: string;
        linkText?: string;
        linkTextEn?: string;
      }[];
    }[];
    contributionsEn?: {
      title: string;
      details: {
        text: string;
        link?: string;
        linkText?: string;
      }[];
    }[];
    challenges: string[];
    challengesEn?: string[];
    results: string[];
    resultsEn?: string[];
  };
  createdAt: Timestamp | SerializedTimestamp;
  updatedAt?: Timestamp | SerializedTimestamp;
};

export type User = {
  userId: string;
  userName: string;
  password: string;
  email: string;
  displayName: string;
  organization: string | null;
  photoURL: string | null;
  role: 'admin' | 'user';
  lastLogin: Timestamp;
  createdAt: Timestamp;
  status: string;
};

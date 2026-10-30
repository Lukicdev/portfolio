export type SchemaPageType = 'blogPost' | 'homepage' | 'about' | 'blogListing' | 'tag' | 'page';

export interface SchemaPageContext {
    pageType: SchemaPageType;
    canonicalUrl: string;
    title: string;
    description: string;
    publishDate?: Date;
    updatedDate?: Date;
    featureImageUrl?: string;
    wordCount?: number;
    tags?: string[];
    tagName?: string;
}

export type SchemaEntity = Record<string, unknown>;

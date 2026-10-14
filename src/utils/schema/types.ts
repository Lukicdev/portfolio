export type SchemaPageType = 'blogPost' | 'homepage' | 'about' | 'blogListing' | 'page';

export interface SchemaPageContext {
    pageType: SchemaPageType;
    canonicalUrl: string;
    title: string;
    description: string;
    publishDate?: Date;
    updatedDate?: Date;
    featureImageUrl?: string;
    wordCount?: number;
}

export type SchemaEntity = Record<string, unknown>;

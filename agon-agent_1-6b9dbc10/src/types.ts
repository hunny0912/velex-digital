export type Service = { id:number; code:string; title:string; description:string; capabilities:string[]; accent:string; sort_order:number };
export type Project = { id:number; title:string; category:string; summary:string; metric:string; metric_label:string; accent:string; year:string; sort_order:number };
export type Testimonial = { id:number; quote:string; author:string; role:string; company:string; sort_order:number };
export type Faq = { id:number; question:string; answer:string; sort_order:number };
export type ProcessStep = { id:number; code:string; title:string; description:string; sort_order:number };
export type Content = { services:Service[]; projects:Project[]; testimonials:Testimonial[]; faqs:Faq[]; process:ProcessStep[] };

// utils/paginate.ts
import { Request } from "express";
import { Model, FindAndCountOptions, FindOptions } from "sequelize";

// نوع داده‌ای که برمی‌گرده
interface PaginationMeta {
  current_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
  last_page: number;
  path: string;
}

interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

interface PaginationLinks {
  first: string;
  last: string;
  next: string | null;
  prev: string | null;
  pages: PaginationLink[];
}

interface PaginatedResult<T> {
  data: T[];
  meta: PaginationMeta;
  links: PaginationLinks;
}

// فانکشن paginate
export const paginate = async <T extends Model>(
  req: Request,
  model: { findAll: (options?: FindOptions) => Promise<T[]>; findAndCountAll: (options?: FindAndCountOptions) => Promise<{ rows: T[]; count: number }> },
  options: FindOptions = {}
): Promise<T[] | PaginatedResult<T>> => {
  const page = req.query.page ? parseInt(req.query.page as string, 10) : null;
  const perPage = req.query.per_page ? parseInt(req.query.per_page as string, 10) : null;

  // اگر صفحه‌بندی نیست → همه رکوردها
  if (!page && !perPage) {
    const rows = await model.findAll({
      ...options,
      order: options.order || [["createdAt", "DESC"]],
    });
    return rows; // ساده بدون meta/links
  }

  const limit = perPage || 10;
  const currentPage = page || 1;
  const offset = (currentPage - 1) * limit;

  const { count, rows } = await model.findAndCountAll({
    ...options,
    limit,
    offset,
  });

  const lastPage = Math.ceil(count / limit);
  const baseUrl = `${req.protocol}://${req.get("host")}${req.baseUrl}${req.path}`;
  const createPageUrl = (p: number) => `${baseUrl}?page=${p}&per_page=${limit}`;

  // ساخت لینک‌ها
  const numberedLinks: PaginationLink[] = [];

  // Previous
  numberedLinks.push({
    url: currentPage > 1 ? createPageUrl(currentPage - 1) : null,
    label: "« قبلی",
    active: false,
  });

  // Page numbers
  for (let i = 1; i <= lastPage; i++) {
    numberedLinks.push({
      url: createPageUrl(i),
      label: `${i}`,
      active: i === currentPage,
    });
  }

  // Next
  numberedLinks.push({
    url: currentPage < lastPage ? createPageUrl(currentPage + 1) : null,
    label: "بعدی »",
    active: false,
  });

  const meta: PaginationMeta = {
    current_page: currentPage,
    per_page: limit,
    total: count,
    from: offset + 1,
    to: offset + rows.length,
    last_page: lastPage,
    path: baseUrl,
  };

  const links: PaginationLinks = {
    first: createPageUrl(1),
    last: createPageUrl(lastPage),
    next: currentPage < lastPage ? createPageUrl(currentPage + 1) : null,
    prev: currentPage > 1 ? createPageUrl(currentPage - 1) : null,
    pages: numberedLinks,
  };

  return {
    data: rows,
    meta,
    links,
  };
};

import { HttpInterceptorFn } from "@angular/common/http";

const STORAGE_KEY = 'kanban-board-id';

function getBoardId(): string {
    let id = localStorage.getItem(STORAGE_KEY);
    if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem(STORAGE_KEY, id);
    }
    return id;
}

export const boardIdInterceptor: HttpInterceptorFn = (req, next) => {
    if (!req.url.startsWith('/api/')) {
        return next(req);
    }


const withBoardId = req.clone({
    setHeaders: { 'X-Board-Id': getBoardId() },
});

return next(withBoardId);

}
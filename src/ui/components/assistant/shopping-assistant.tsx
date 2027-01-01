"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/ui/components/ui/button";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { SaleorImage } from "@/ui/atoms/saleor-image";
import { cn } from "@/lib/utils";

type ProductCard = {
	slug: string;
	name: string;
	price: number;
	was: number | null;
	currency: string;
	inStock: boolean;
	image: string;
	imageLarge: string;
};
type Message = { role: "user" | "assistant"; content: string; products?: ProductCard[] };

const SUGGESTIONS = ["suggestionAudio", "suggestionGift", "suggestionSale"] as const;
/** The English text matches the API's FAQ list word for word, so those answers are instant. */
const FAQS = ["faqDelivery", "faqShipping", "faqReturns", "faqPayment", "faqOrder"] as const;

/** Chat button and panel. The answers come from the API's `/assistant`, which only knows our catalogue. */
export function ShoppingAssistant() {
	const t = useTranslations("assistant");
	const format = useFormatter();
	const [open, setOpen] = useState(false);
	const [messages, setMessages] = useState<Message[]>([]);
	const [draft, setDraft] = useState("");
	const [waiting, setWaiting] = useState(false);
	const [failed, setFailed] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);
	const openerRef = useRef<HTMLButtonElement>(null);
	const listRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (open) inputRef.current?.focus();
	}, [open]);

	useEffect(() => {
		listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
	}, [messages, waiting, failed]);

	const close = () => {
		setOpen(false);
		requestAnimationFrame(() => openerRef.current?.focus());
	};

	const ask = async (question: string) => {
		const content = question.trim();
		if (!content || waiting) return;
		const next: Message[] = [...messages, { role: "user", content }];
		setMessages(next);
		setDraft("");
		setFailed(false);
		setWaiting(true);
		try {
			// eslint-disable-next-line paper/no-direct-saleor -- /assistant is a plain JSON endpoint, not GraphQL
			const response = await fetch(new URL("/assistant", process.env.NEXT_PUBLIC_SALEOR_API_URL), {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ messages: next.slice(-7).map(({ role, content }) => ({ role, content })) }),
			});
			if (!response.ok) throw new Error(`Assistant replied ${response.status}`);
			const answer = (await response.json()) as { reply: string; products: ProductCard[] };
			setMessages([...next, { role: "assistant", content: answer.reply, products: answer.products }]);
		} catch {
			setMessages(messages);
			setDraft(content);
			setFailed(true);
		} finally {
			setWaiting(false);
		}
	};

	const submit = (event: FormEvent) => {
		event.preventDefault();
		void ask(draft);
	};

	if (!open) {
		return (
			<Button
				ref={openerRef}
				onClick={() => setOpen(true)}
				className="fixed bottom-24 right-4 z-40 h-12 rounded-full px-5 shadow-lg md:bottom-6 md:right-6"
			>
				<MessageCircle className="h-5 w-5" aria-hidden />
				{t("open")}
			</Button>
		);
	}

	return (
		<section
			role="dialog"
			aria-label={t("title")}
			onKeyDown={(event) => event.key === "Escape" && close()}
			className="fixed inset-0 z-50 flex flex-col bg-background shadow-lg sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(620px,calc(100dvh-3rem))] sm:w-[400px] sm:rounded-xl sm:border sm:border-border"
		>
			<header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
				<div>
					<h2 className="font-semibold">{t("title")}</h2>
					<p className="text-xs text-muted-foreground">{t("note")}</p>
				</div>
				<Button variant="ghost" size="icon" onClick={close} aria-label={t("close")}>
					<X className="h-5 w-5" aria-hidden />
				</Button>
			</header>

			<div ref={listRef} aria-live="polite" className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 text-sm">
				<p className="w-fit max-w-[85%] rounded-xl bg-muted px-3 py-2">{t("greeting")}</p>
				{messages.length === 0 && !waiting && (
					<>
						<Questions questions={SUGGESTIONS.map((key) => t(key))} onAsk={ask} />
						<div className="flex items-baseline justify-between pt-2">
							<h3 className="font-medium">{t("faqTitle")}</h3>
							<LinkWithChannel
								href="/pages/faq"
								prefetch={false}
								onClick={() => window.matchMedia("(max-width: 639px)").matches && setOpen(false)}
								className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
							>
								{t("faqAll")}
							</LinkWithChannel>
						</div>
						<Questions questions={FAQS.map((key) => t(key))} onAsk={ask} />
					</>
				)}
				{messages.map((message, index) =>
					message.role === "user" ? (
						<p
							key={index}
							className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-xl bg-primary px-3 py-2 text-primary-foreground"
						>
							{message.content}
						</p>
					) : (
						<div key={index} className="space-y-2">
							<p className="w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-xl bg-muted px-3 py-2">
								{message.content}
							</p>
							{!!message.products?.length && (
								<div className={cn("grid gap-2", message.products.length > 1 && "grid-cols-2")}>
									{message.products.map((product) => (
										<LinkWithChannel
											key={product.slug}
											href={`/products/${product.slug}`}
											prefetch={false}
											onClick={() => window.matchMedia("(max-width: 639px)").matches && setOpen(false)}
											className="overflow-hidden rounded-xl border border-border transition-colors hover:bg-muted"
										>
											<span
												className={cn(
													"relative block bg-muted",
													message.products?.length === 1 ? "aspect-[4/3]" : "aspect-square",
												)}
											>
												<SaleorImage
													src={product.imageLarge}
													srcSet={`${product.image} 256w, ${product.imageLarge} 512w`}
													alt=""
													sizes={message.products?.length === 1 ? "366px" : "180px"}
													loading="eager"
													className="object-cover"
												/>
											</span>
											<span className="block p-3">
												<span className="block font-medium">{product.name}</span>
												<span className="text-muted-foreground">
													{format.number(product.price, { style: "currency", currency: product.currency })}
													{product.was !== null && (
														<s className="ml-2">
															{format.number(product.was, { style: "currency", currency: product.currency })}
														</s>
													)}
												</span>
												{!product.inStock && (
													<span className="block text-xs text-destructive">{t("outOfStock")}</span>
												)}
											</span>
										</LinkWithChannel>
									))}
								</div>
							)}
						</div>
					),
				)}
				{waiting && <p className="w-fit animate-pulse rounded-xl bg-muted px-3 py-2">{t("thinking")}</p>}
				{failed && (
					<p role="alert" className="text-destructive">
						{t("error")}
					</p>
				)}
			</div>

			<form onSubmit={submit} className="flex gap-2 border-t border-border p-3">
				<input
					ref={inputRef}
					value={draft}
					onChange={(event) => setDraft(event.target.value)}
					maxLength={500}
					placeholder={t("placeholder")}
					aria-label={t("placeholder")}
					className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-base focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
				/>
				<Button type="submit" size="icon" disabled={waiting || !draft.trim()} aria-label={t("send")}>
					<Send className="h-4 w-4" aria-hidden />
				</Button>
			</form>
		</section>
	);
}

function Questions({ questions, onAsk }: { questions: string[]; onAsk: (question: string) => Promise<void> }) {
	return (
		<div className="flex flex-wrap gap-2">
			{questions.map((question) => (
				<Button
					key={question}
					variant="outline-solid"
					size="sm"
					className="h-auto min-h-9 whitespace-normal py-1.5 text-left"
					onClick={() => void onAsk(question)}
				>
					{question}
				</Button>
			))}
		</div>
	);
}

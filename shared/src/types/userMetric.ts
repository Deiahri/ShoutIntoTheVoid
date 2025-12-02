export interface UserMetricObj {
	user?: {
		updatesThisSecond: number,
		requestsThisSecond: number,
	},
	post?: {
		createdThisSecond: number,
		requestsThisSecond: number,
	}
}
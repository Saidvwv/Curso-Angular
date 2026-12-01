import {
  reducerDestinosViajes,
  DestinosViajesState,
  initializeDestinosViajesState,
  InitMyDataAction,
  NuevoDestinoAction,
  TrackingTagsAction,
} from './destinos-viajes-state.model';
import { DestinoViajeModel } from './destino-viaje.model';

describe('reducerDestinosViajes', () => {
  it('should reduce init data', () => {
    const prevState: DestinosViajesState = initializeDestinosViajesState();
    const action: InitMyDataAction = new InitMyDataAction(['destino 1', 'destino 2']);
    const newState: DestinosViajesState = reducerDestinosViajes(prevState, action);
    expect(newState.items.length).toEqual(2);
    expect(newState.items[0].nombre).toEqual('destino 1');
  });

  it('should reduce new item added', () => {
    const prevState: DestinosViajesState = initializeDestinosViajesState();
    const action: NuevoDestinoAction = new NuevoDestinoAction(new DestinoViajeModel('barcelona', 'url'));
    const newState: DestinosViajesState = reducerDestinosViajes(prevState, action);
    expect(newState.items.length).toEqual(1);
    expect(newState.items[0].nombre).toEqual('barcelona');
  });

  it('should add the number of tags to trackingTags', () => {
    const prevState: DestinosViajesState = initializeDestinosViajesState();
    const action: TrackingTagsAction = new TrackingTagsAction(['destino_vote_up', 'lista_destinos_item']);
    const newState: DestinosViajesState = reducerDestinosViajes(prevState, action);
    expect(newState.trackingTags).toEqual(2);
  });
});
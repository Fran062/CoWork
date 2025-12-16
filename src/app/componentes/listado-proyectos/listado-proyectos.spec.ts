import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoProyectos } from './listado-proyectos';

describe('ListadoProyectos', () => {
  let component: ListadoProyectos;
  let fixture: ComponentFixture<ListadoProyectos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoProyectos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListadoProyectos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
